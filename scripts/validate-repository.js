import fs from "node:fs/promises";
import path from "node:path";
import yaml from "js-yaml";

const root = process.cwd();
const registry = yaml.load(await fs.readFile(path.join(root, "registry/resources.yaml"), "utf8"));
if (!registry || registry.schema_version !== 1 || !Array.isArray(registry.resources)) {
  throw new Error("Invalid resource registry: expected schema_version 1 and a resources array.");
}

const LICENCES = new Set(["MIT", "Apache-2.0", "CC-BY-4.0"]);
const ADAPTATIONS = new Set(["port", "rewrite"]);
const EVIDENCE_STATES = new Set(["ported-unverified", "rewritten-unverified", "verified-in-use"]);
const PROVENANCE_FIELDS = ["repository", "commit", "path", "licence", "adaptation", "changes"];

function checkSourcing(resource) {
  const origin = resource.origin;
  if (origin === "foundry") return false;
  if (!origin || typeof origin !== "object" || Array.isArray(origin)) {
    throw new Error("Resource " + resource.id + " needs origin \"foundry\" or a provenance record.");
  }
  for (const field of PROVENANCE_FIELDS) {
    if (typeof origin[field] !== "string" || !origin[field].trim()) {
      throw new Error("Provenance for " + resource.id + " is missing \"" + field + "\".");
    }
  }
  if (!/^[0-9a-f]{7,40}$/.test(origin.commit)) {
    throw new Error("Provenance commit for " + resource.id + " is not a pinned commit hash: " + origin.commit);
  }
  if (!LICENCES.has(origin.licence)) {
    throw new Error("Provenance licence for " + resource.id + " is not a known SPDX identifier: " + origin.licence);
  }
  if (!ADAPTATIONS.has(origin.adaptation)) {
    throw new Error("Provenance adaptation for " + resource.id + " must be port or rewrite: " + origin.adaptation);
  }
  const evidence = resource.evidence;
  if (!evidence || typeof evidence !== "object" || Array.isArray(evidence)) {
    throw new Error("Adapted resource " + resource.id + " needs an evidence record.");
  }
  if (!EVIDENCE_STATES.has(evidence.status)) {
    throw new Error("Evidence status for " + resource.id + " must be ported-unverified, rewritten-unverified or verified-in-use: " + evidence.status);
  }
  if (!Array.isArray(evidence.used_in) || !Array.isArray(evidence.observations)) {
    throw new Error("Evidence for " + resource.id + " needs used_in and observations arrays.");
  }
  if (evidence.status === "verified-in-use" && evidence.used_in.length === 0) {
    throw new Error("Evidence for " + resource.id + " claims verified-in-use without recording where it was used.");
  }
  if (resource.status === "stable" && evidence.status !== "verified-in-use") {
    throw new Error("Adapted resource " + resource.id + " cannot be stable without verified-in-use evidence.");
  }
  return true;
}

let adapted = 0;
const byId = new Map();
for (const resource of registry.resources) {
  if (checkSourcing(resource)) adapted++;
  if (!resource || typeof resource.id !== "string" || !resource.id.trim()) throw new Error("Every resource needs a non-empty ID.");
  if (byId.has(resource.id)) throw new Error("Duplicate resource ID: " + resource.id);
  if (typeof resource.path !== "string" || !resource.path.trim()) throw new Error("Missing path for " + resource.id);
  const normalized = resource.path.replaceAll("\\", "/");
  if (normalized.startsWith("/") || /^[A-Za-z]:/.test(normalized) || normalized.split("/").some(part => !part || part === "." || part === "..")) {
    throw new Error("Unsafe resource path for " + resource.id + ": " + resource.path);
  }
  const absolute = path.resolve(root, normalized);
  if (!absolute.startsWith(root + path.sep)) throw new Error("Resource path escapes repository: " + resource.path);
  const stat = await fs.lstat(absolute).catch(() => null);
  if (!stat?.isFile()) throw new Error("Resource is missing or not a regular file: " + resource.path);
  byId.set(resource.id, resource);
}

const visiting = new Set();
const visited = new Set();
function visit(id, chain = []) {
  if (visiting.has(id)) throw new Error("Resource dependency cycle: " + [...chain, id].join(" -> "));
  if (visited.has(id)) return;
  const resource = byId.get(id);
  if (!resource) throw new Error("Unknown resource dependency: " + id);
  visiting.add(id);
  for (const dependency of resource.dependencies ?? []) {
    if (!byId.has(dependency)) throw new Error(resource.id + " references missing dependency " + dependency);
    visit(dependency, [...chain, id]);
  }
  visiting.delete(id);
  visited.add(id);
}
for (const id of byId.keys()) visit(id);
// Unregistered-file check (RW-4): every resource file on disk in the six
// resource categories must have a registry entry. A missing category directory
// contributes no files (vacuously passes); any file matching a category's
// resource pattern that is absent from the registry is an error.
const RESOURCE_CATEGORIES = [
  { dir: "skills", isResource: (rel) => /\/SKILL\.md$/.test(rel) },
  { dir: "commands", isResource: (rel) => rel.endsWith(".md") },
  { dir: "templates", isResource: (rel) => !rel.endsWith("README.md") },
  { dir: "standards", isResource: (rel) => rel.endsWith(".md") },
  { dir: "workflows", isResource: (rel) => rel.endsWith(".md") },
  { dir: "profiles", isResource: (rel) => rel.endsWith(".md") && !rel.endsWith("README.md") },
];

async function walkResourceFiles(dir) {
  const out = [];
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch (error) {
    if (error && error.code !== "ENOENT") throw error;
    return out;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory() && !entry.isSymbolicLink()) {
      out.push(...await walkResourceFiles(full));
    } else if (entry.isFile() && !entry.isSymbolicLink()) {
      out.push(full);
    }
  }
  return out;
}

const registeredPaths = new Set(registry.resources.map((r) => String(r.path).replace(/\\/g, "/")));
for (const category of RESOURCE_CATEGORIES) {
  const absDir = path.join(root, category.dir);
  const files = await walkResourceFiles(absDir);
  for (const full of files) {
    const rel = path.relative(root, full).split(path.sep).join("/");
    if (!category.isResource(rel)) continue;
    if (!registeredPaths.has(rel)) {
      throw new Error("Unregistered resource file: " + rel + " (category: " + category.dir + "). Add it to registry/resources.yaml or remove it.");
    }
  }
}

console.log("Repository validation passed: " + byId.size + " resources (" + adapted + " adapted), unique IDs, safe existing paths, valid dependencies, no dependency cycles, complete provenance and evidence records, and no unregistered resource files.");
