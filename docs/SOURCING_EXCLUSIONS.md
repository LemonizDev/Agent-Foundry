# Sourcing Exclusion Register

Every skill triaged out of the external sourcing inventory is recorded here with the reason it was excluded. The register exists so the same 658 decisions are never re-litigated one resource at a time: a skill listed below is out of scope until the inventory is re-run with a new rationale.

| Field | Value |
|---|---|
| Sources | `affaan-m/ECC` (MIT), `NVIDIA/skills` (Apache-2.0, CC-BY-4.0) |
| Inventory measured | 2026-12-01 (UTC) |
| Pinned commits | ECC `4adeee6`, NVIDIA `f34b53e` |
| Canonical skills triaged | 836 |
| Port | 122 |
| Rewrite | 56 |
| **Excluded (skip)** | **658** |

Ports and rewrites are not listed here. Adaptations that have been made are recorded in [`SOURCING_ADAPTATIONS.md`](SOURCING_ADAPTATIONS.md); rewrites are deferred until each one has a design conversation.

## Exclusion reasons

| Reason | Excluded |
|---|---:|
| vendor product ops | 97 |
| GPU library / low-level product ops | 44 |
| NeMo / Nemotron framework ops | 49 |
| robotics / simulation product ops | 37 |
| DOCA / BlueField DPU product ops | 53 |
| Jetson embedded product ops | 38 |
| vision / healthcare product ops | 32 |
| BioNeMo / life-science product ops | 42 |
| Holoscan sensor product ops | 15 |
| "business or media operations | 50 |
| "domain-specific or single-vendor | 46 |
| "ECC runtime | 68 |
| NIM microservice ops | 5 |
| TAO toolkit product ops | 81 |
| vendor catalog tooling | 1 |
| **Total** | **658** |

An excluded skill is a recorded decision, not a judgement about quality. Most of them are sound engineering guides for a product Foundry does not provide (a runtime, a scheduler, a vendor SDK) or for a domain that is not software development.

## vendor product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `amc-run-rtsp-calibration` | - |
| nvidia | `amc-run-sample-calibration` | - |
| nvidia | `amc-run-video-calibration` | - |
| nvidia | `amc-setup-calibration-stack` | - |
| nvidia | `cdf-anomalygen` | - |
| nvidia | `cdf-augmentation` | - |
| nvidia | `cdf-auto-labeling` | - |
| nvidia | `cdf-autonomous-vehicle-dataset-generation` | - |
| nvidia | `cdf-curation-and-retrieval` | - |
| nvidia | `cdf-defect-image-generation` | - |
| nvidia | `cdf-event-video-generation` | - |
| nvidia | `cdf-image-attribute-augmentation` | - |
| nvidia | `cdf-orchestration-preflight` | - |
| nvidia | `cdf-orchestration-setup` | - |
| nvidia | `cdf-orchestration-write-dag` | - |
| nvidia | `cdf-simulation` | - |
| nvidia | `cdf-video-data-augmentation` | - |
| nvidia | `compileiq-author-objective` | - |
| nvidia | `compileiq-booster-pack` | - |
| nvidia | `compileiq-bootstrap` | - |
| nvidia | `compileiq-debug` | - |
| nvidia | `compileiq-run-search` | - |
| nvidia | `compileiq-search-space` | - |
| nvidia | `compileiq-validate-result` | - |
| nvidia | `daqiri-onboarding` | - |
| nvidia | `dgx-spark-skills` | - |
| nvidia | `dynamo-interconnect-check` | - |
| nvidia | `dynamo-recipe-runner` | - |
| nvidia | `dynamo-router-starter` | - |
| nvidia | `dynamo-troubleshoot` | - |
| nvidia | `earth2studio-create-datasource` | - |
| nvidia | `earth2studio-create-diagnostic` | - |
| nvidia | `earth2studio-create-prognostic` | - |
| nvidia | `earth2studio-data-fetch` | - |
| nvidia | `earth2studio-deterministic-forecast` | - |
| nvidia | `earth2studio-discover` | - |
| nvidia | `earth2studio-install` | - |
| nvidia | `ethos-explore` | - |
| nvidia | `ethos-orchestrate` | - |
| nvidia | `ethos-write` | - |
| nvidia | `fastgen-add-method` | - |
| nvidia | `fastgen-add-modality` | - |
| nvidia | `fastgen-add-network` | - |
| nvidia | `fastgen-configure` | - |
| nvidia | `fastgen-dataset` | - |
| nvidia | `fastgen-develop` | - |
| nvidia | `fastgen-inference` | - |
| nvidia | `fastgen-runtime` | - |
| nvidia | `fastgen-setup` | - |
| nvidia | `fastgen-train` | - |
| nvidia | `fastgen-validate` | - |
| nvidia | `ising-calibration-setup` | - |
| nvidia | `kumo-custom-populations` | - |
| nvidia | `kumo-data-science` | - |
| nvidia | `kumo-graph-visualization` | - |
| nvidia | `kumo-model-explanations` | - |
| nvidia | `kumo-model-persistence` | - |
| nvidia | `kumo-model-tuning` | - |
| nvidia | `kumo-training-diagnostics` | - |
| nvidia | `kumoai-reference` | - |
| nvidia | `launch-nemo-rl` | - |
| nvidia | `mcore-run-on-slurm` | - |
| nvidia | `modelopt-day0-release` | - |
| nvidia | `modelopt-quant-recipe-search` | - |
| nvidia | `nvalchemi-toolkit` | - |
| nvidia | `nvat-corim-attestation` | - |
| nvidia | `nvat-install-and-guide` | - |
| nvidia | `nvat-troubleshooting` | - |
| nvidia | `nvflare-autofl` | - |
| nvidia | `nvflare-autofl-report` | - |
| nvidia | `nvflare-convert-huggingface` | - |
| nvidia | `nvflare-convert-lightning` | - |
| nvidia | `nvflare-convert-pytorch` | - |
| nvidia | `nvflare-diagnose-job` | - |
| nvidia | `nvflare-fed-stats` | - |
| nvidia | `nvflare-orient` | - |
| nvidia | `nvflare-shared` | - |
| nvidia | `nvidia-app` | - |
| nvidia | `nvidia-broadcast` | - |
| nvidia | `nvidia-ontology-management` | - |
| nvidia | `nvidia-ontology-query` | - |
| nvidia | `nvidia-ontology-setup` | - |
| nvidia | `paidf-cosmos-predict` | - |
| nvidia | `portfolio-optimization` | - |
| nvidia | `pva-build-test` | - |
| nvidia | `pva-debug` | - |
| nvidia | `pva-doctor` | - |
| nvidia | `pva-opgen` | - |
| nvidia | `pva-setup` | - |
| nvidia | `pva-spec` | - |
| nvidia | `rtx-remix-modding` | - |
| nvidia | `runai-audit-assigned-quota` | - |
| nvidia | `runai-diagnose-failed-workload` | - |
| nvidia | `runai-get-cluster-health-summary` | - |
| nvidia | `runai-get-utilization-overview` | - |
| nvidia | `runai-get-workload-health-summary` | - |
| nvidia | `sdm-tabular-prediction` | - |

## GPU library / low-level product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `accelerated-computing-cudf` | - |
| nvidia | `accelerated-computing-cugraph` | - |
| nvidia | `cccl` | - |
| nvidia | `compute-sanitizer-diagnose-cuda-bugs` | - |
| nvidia | `convert-hf-to-te` | - |
| nvidia | `cuda-python` | - |
| nvidia | `cudaq-algorithms` | - |
| nvidia | `cudaq-guide` | - |
| nvidia | `cudaq-importing` | - |
| nvidia | `cudf-query-engine-builder` | - |
| nvidia | `cudnn-compile-and-serialize` | - |
| nvidia | `cudnn-install` | - |
| nvidia | `cuml` | - |
| nvidia | `cuopt-multi-objective-exploration` | - |
| nvidia | `cute-dsl-deprecation-migration` | - |
| nvidia | `dali-dynamic-mode` | - |
| nvidia | `data-designer` | - |
| nvidia | `nccl-build` | - |
| nvidia | `nccl-docs` | - |
| nvidia | `nccl-tutorial` | - |
| nvidia | `nixl-docs` | - |
| nvidia | `nsight-port-cpu-to-gpu` | - |
| nvidia | `nvshmem-collect-performance-data` | - |
| nvidia | `nvshmem-configure-nic-pe-mapping` | - |
| nvidia | `nvshmem-docs` | - |
| nvidia | `nvshmem-enable-tma` | - |
| nvidia | `nvshmem-get-started` | - |
| nvidia | `nvshmem-install` | - |
| nvidia | `nvshmem-select-remote-transport` | - |
| nvidia | `nvshmem-troubleshoot-and-report-bugs` | - |
| nvidia | `nvshmem-tune-performance` | - |
| nvidia | `tilegym-adding-cutile-kernel` | - |
| nvidia | `tilegym-converting-cutile-to-julia` | - |
| nvidia | `tilegym-converting-cutile-to-triton` | - |
| nvidia | `tilegym-cutile-autotuning` | - |
| nvidia | `tilegym-cutile-python` | - |
| nvidia | `tilegym-improve-cutile-kernel-perf` | - |
| nvidia | `tilegym-monkey-patch-kernels-to-transformers` | - |
| nvidia | `triton-onnx-model-repository` | - |
| nvidia | `triton-pytorch-model-repository` | - |
| nvidia | `trtllm-serve-config-guide` | - |
| nvidia | `warp-compile-time-optimizer` | - |
| nvidia | `warp-debug-gradients` | - |
| nvidia | `warp-eval` | - |

## NeMo / Nemotron framework ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `nemo-automodel-distributed-training` | - |
| nvidia | `nemo-automodel-launcher-config` | - |
| nvidia | `nemo-automodel-model-onboarding` | - |
| nvidia | `nemo-automodel-recipe-development` | - |
| nvidia | `nemo-fabric-build-adapter` | - |
| nvidia | `nemo-fabric-integrate` | - |
| nvidia | `nemo-gym-analyzing-results` | - |
| nvidia | `nemo-gym-reward-profiling` | - |
| nvidia | `nemo-gym-run-and-babysit-eval` | - |
| nvidia | `nemo-mbridge-mlm-bridge-training` | - |
| nvidia | `nemo-mbridge-multi-node-slurm` | - |
| nvidia | `nemo-mbridge-perf-activation-recompute` | - |
| nvidia | `nemo-mbridge-perf-cpu-offloading` | - |
| nvidia | `nemo-mbridge-perf-cuda-graphs` | - |
| nvidia | `nemo-mbridge-perf-expert-parallel-overlap` | - |
| nvidia | `nemo-mbridge-perf-hierarchical-context-parallel` | - |
| nvidia | `nemo-mbridge-perf-megatron-fsdp` | - |
| nvidia | `nemo-mbridge-perf-memory-tuning` | - |
| nvidia | `nemo-mbridge-perf-moe-comm-overlap` | - |
| nvidia | `nemo-mbridge-perf-moe-dispatcher-selection` | - |
| nvidia | `nemo-mbridge-perf-moe-hardware-configs` | - |
| nvidia | `nemo-mbridge-perf-moe-long-context` | - |
| nvidia | `nemo-mbridge-perf-moe-optimization-workflow` | - |
| nvidia | `nemo-mbridge-perf-moe-vlm-training` | - |
| nvidia | `nemo-mbridge-perf-parallelism-strategies` | - |
| nvidia | `nemo-mbridge-perf-sequence-packing` | - |
| nvidia | `nemo-mbridge-perf-tp-dp-comm-overlap` | - |
| nvidia | `nemo-mbridge-recipe-recommender` | - |
| nvidia | `nemo-mbridge-resiliency` | - |
| nvidia | `nemo-relay-debug-runtime-integration` | - |
| nvidia | `nemo-relay-get-started` | - |
| nvidia | `nemo-relay-install` | - |
| nvidia | `nemo-relay-instrument-calls` | - |
| nvidia | `nemo-relay-instrument-context-isolation` | - |
| nvidia | `nemo-relay-instrument-typed-wrappers` | - |
| nvidia | `nemo-relay-migrate-from-flow` | - |
| nvidia | `nemo-relay-plugin-adaptive-tuning` | - |
| nvidia | `nemo-relay-plugin-build` | - |
| nvidia | `nemo-relay-plugin-observability` | - |
| nvidia | `nemo-retriever` | - |
| nvidia | `nemo-retriever-mcp` | - |
| nvidia | `nemo-rl-brev-etiquette` | - |
| nvidia | `nemo-rl-docs` | - |
| nvidia | `nemoclaw-user-guide` | - |
| nvidia | `nemotron-asr-finetune` | - |
| nvidia | `nemotron-customize` | - |
| nvidia | `nemotron-retrieval-recipes` | - |
| nvidia | `nemotron-speech` | - |
| nvidia | `nemotron-voice-agent-builder` | - |

## robotics / simulation product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `foundationpose-pipeline` | - |
| nvidia | `foundationpose-setup` | - |
| nvidia | `i4h-lerobot-viz` | - |
| nvidia | `i4h-workflow` | - |
| nvidia | `i4h-workflow-create` | - |
| nvidia | `i4h-workflow-dataset-annotate` | - |
| nvidia | `i4h-workflow-dataset-convert` | - |
| nvidia | `i4h-workflow-dataset-mimic` | - |
| nvidia | `i4h-workflow-dataset-replay` | - |
| nvidia | `i4h-workflow-dataset-teleop` | - |
| nvidia | `i4h-workflow-e2e` | - |
| nvidia | `i4h-workflow-finetune` | - |
| nvidia | `i4h-workflow-scene-edit` | - |
| nvidia | `i4h-workflow-setup` | - |
| nvidia | `i4h-workflow-train-rl` | - |
| nvidia | `i4h-workflow-validate` | - |
| nvidia | `isaac-cable-insertion-policy-deployment` | - |
| nvidia | `isaac-cable-insertion-policy-training` | - |
| nvidia | `isaac-humanoid-cloud-control` | - |
| nvidia | `isaac-mission-control-showcase` | - |
| nvidia | `newton-performance` | - |
| nvidia | `newton-usage` | - |
| nvidia | `omniverse-cad-to-simready` | - |
| nvidia | `omniverse-content-services` | - |
| nvidia | `omniverse-realtime-viewer` | - |
| nvidia | `omniverse-usd-performance-tuning` | - |
| nvidia | `ovnewton-usage` | - |
| nvidia | `physical-ai-defect-image-generation` | - |
| nvidia | `physical-ai-infrastructure-setup-and-resilient-scaling` | - |
| nvidia | `physical-ai-neural-reconstruction` | - |
| nvidia | `physical-ai-physics-selection` | - |
| nvidia | `physical-ai-video-data-augmentation` | - |
| nvidia | `physicsnemo-discover` | - |
| nvidia | `physicsnemo-shard-tensor` | - |
| nvidia | `rtvi-cv-customize-model` | - |
| nvidia | `rtvi-cv-scaffold-vss-service` | - |
| nvidia | `rtvi-vlm-customize-model` | - |

## DOCA / BlueField DPU product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `doca-aes-gcm` | - |
| nvidia | `doca-argp` | - |
| nvidia | `doca-argus` | - |
| nvidia | `doca-bare-metal-deployment` | - |
| nvidia | `doca-bench` | - |
| nvidia | `doca-bf3-deployment` | - |
| nvidia | `doca-bf4-deployment` | - |
| nvidia | `doca-caps` | - |
| nvidia | `doca-comch` | - |
| nvidia | `doca-comm-channel-admin` | - |
| nvidia | `doca-common` | - |
| nvidia | `doca-compress` | - |
| nvidia | `doca-container-deployment` | - |
| nvidia | `doca-debug` | - |
| nvidia | `doca-devemu` | - |
| nvidia | `doca-dma` | - |
| nvidia | `doca-dms` | - |
| nvidia | `doca-dpa` | - |
| nvidia | `doca-dpdk-bridge` | - |
| nvidia | `doca-dts` | - |
| nvidia | `doca-erasure-coding` | - |
| nvidia | `doca-eth` | - |
| nvidia | `doca-firefly` | - |
| nvidia | `doca-flow` | - |
| nvidia | `doca-flow-tune` | - |
| nvidia | `doca-gpunetio` | - |
| nvidia | `doca-hardware-safety` | - |
| nvidia | `doca-mgmt` | - |
| nvidia | `doca-ngauge` | - |
| nvidia | `doca-pcc` | - |
| nvidia | `doca-pcc-counters` | - |
| nvidia | `doca-perftest` | - |
| nvidia | `doca-pipeline-language-developer-tools` | - |
| nvidia | `doca-programming-guide` | - |
| nvidia | `doca-public-knowledge-map` | - |
| nvidia | `doca-rdma` | - |
| nvidia | `doca-rmax` | - |
| nvidia | `doca-setup` | - |
| nvidia | `doca-sha` | - |
| nvidia | `doca-sha-offload-engine` | - |
| nvidia | `doca-socket-relay` | - |
| nvidia | `doca-spcx-cc` | - |
| nvidia | `doca-sta` | - |
| nvidia | `doca-structured-tools-contract` | - |
| nvidia | `doca-telemetry` | - |
| nvidia | `doca-telemetry-exporter` | - |
| nvidia | `doca-telemetry-traceback-application` | - |
| nvidia | `doca-telemetry-utils` | - |
| nvidia | `doca-upgrade` | - |
| nvidia | `doca-urom` | - |
| nvidia | `doca-urom-svc` | - |
| nvidia | `doca-verbs` | - |
| nvidia | `doca-version` | - |

## Jetson embedded product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `jetson-build-source` | - |
| nvidia | `jetson-customize-camera` | - |
| nvidia | `jetson-customize-clocks` | - |
| nvidia | `jetson-customize-fan` | - |
| nvidia | `jetson-customize-mgbe` | - |
| nvidia | `jetson-customize-nvpmodel` | - |
| nvidia | `jetson-customize-pcie` | - |
| nvidia | `jetson-customize-pinmux` | - |
| nvidia | `jetson-customize-uphy` | - |
| nvidia | `jetson-customize-usb` | - |
| nvidia | `jetson-derive-carrier` | - |
| nvidia | `jetson-diagnostic` | - |
| nvidia | `jetson-download-bsp` | - |
| nvidia | `jetson-flash-image` | - |
| nvidia | `jetson-generate-kb` | - |
| nvidia | `jetson-headless-mode` | - |
| nvidia | `jetson-inference-mem-tune` | - |
| nvidia | `jetson-init-image` | - |
| nvidia | `jetson-init-source` | - |
| nvidia | `jetson-init-target` | - |
| nvidia | `jetson-link-docs` | - |
| nvidia | `jetson-llm-benchmark` | - |
| nvidia | `jetson-llm-serve` | - |
| nvidia | `jetson-memory-audit` | - |
| nvidia | `jetson-optimize-memory` | - |
| nvidia | `jetson-package` | - |
| nvidia | `jetson-print-bsp-info` | - |
| nvidia | `jetson-print-device-info` | - |
| nvidia | `jetson-promote-image` | - |
| nvidia | `jetson-quick-start` | - |
| nvidia | `jetson-set-target` | - |
| nvidia | `jetson-speculative-decoding` | - |
| nvidia | `jetson-validate-image` | - |
| nvidia | `jetson-video-benchmark` | - |
| nvidia | `jetson-video-capability` | - |
| nvidia | `jetson-video-pipeline` | - |
| nvidia | `jetson-video-recipe` | - |
| nvidia | `jetson-video-setup` | - |

## vision / healthcare product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `ambient-healthcare-agent-with-nemotron-voice-agent` | - |
| nvidia | `deepstream-dev` | - |
| nvidia | `deepstream-generate-pipeline` | - |
| nvidia | `deepstream-import-vision-model` | - |
| nvidia | `deepstream-profile-pipeline` | - |
| nvidia | `deepstream-run-mv3dt` | - |
| nvidia | `deepstream-sop` | - |
| nvidia | `dicom-metadata-extract` | - |
| nvidia | `dicom-series-preflight` | - |
| nvidia | `dicom-series-to-volume` | - |
| nvidia | `digital-health-clinical-asr-build` | - |
| nvidia | `digital-health-clinical-asr-eval` | - |
| nvidia | `digital-health-clinical-asr-finetune` | - |
| nvidia | `digital-health-clinical-asr-setup` | - |
| nvidia | `medtech-model-evidence-export` | - |
| nvidia | `nv-generate-ct-rflow` | - |
| nvidia | `nv-generate-mr-brain` | - |
| nvidia | `nv-generate-mr-brain-finetune` | - |
| nvidia | `nv-generate-vae-finetune` | - |
| nvidia | `nv-reason-ct` | - |
| nvidia | `nv-reason-cxr` | - |
| nvidia | `nv-reason-pathwsi` | - |
| nvidia | `nv-segment-ct` | - |
| nvidia | `nv-segment-ct-finetune` | - |
| nvidia | `nv-segment-ctmr` | - |
| nvidia | `vss-ask-video` | - |
| nvidia | `vss-build-vision-ai` | - |
| nvidia | `vss-generate-video-report` | - |
| nvidia | `vss-generate-video-report-rag` | - |
| nvidia | `vss-query-analytics` | - |
| nvidia | `vss-search-archive` | - |
| nvidia | `vss-summarize-video` | - |

## BioNeMo / life-science product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `bioir-bench-perf-oss` | - |
| nvidia | `bioir-make-data-pipeline` | - |
| nvidia | `bioir-model-onboard` | - |
| nvidia | `bionemo-boltz2-nim` | - |
| nvidia | `bionemo-codonfm-embed` | - |
| nvidia | `bionemo-codonfm-finetune` | - |
| nvidia | `bionemo-codonfm-score` | - |
| nvidia | `bionemo-codonfm-setup` | - |
| nvidia | `bionemo-complexa-evaluate-pdbs` | - |
| nvidia | `bionemo-complexa-sweep` | - |
| nvidia | `bionemo-complexa-target` | - |
| nvidia | `bionemo-cuequivariance` | - |
| nvidia | `bionemo-cuequivariance-jax` | - |
| nvidia | `bionemo-cuequivariance-torch` | - |
| nvidia | `bionemo-cupotential-benchmark` | - |
| nvidia | `bionemo-cupotential-custom-potentials` | - |
| nvidia | `bionemo-cupotential-install` | - |
| nvidia | `bionemo-cupotential-openmm` | - |
| nvidia | `bionemo-cupotential-validate` | - |
| nvidia | `bionemo-diffdock-nim` | - |
| nvidia | `bionemo-drug-discovery-pipeline` | - |
| nvidia | `bionemo-evo2-nim` | - |
| nvidia | `bionemo-genmol-nim` | - |
| nvidia | `bionemo-genomics-workflow-acceleration` | - |
| nvidia | `bionemo-kermt-add-cmim-pretrain` | - |
| nvidia | `bionemo-kermt-continue-pretrain` | - |
| nvidia | `bionemo-kermt-embed` | - |
| nvidia | `bionemo-kermt-finetune` | - |
| nvidia | `bionemo-kermt-infer` | - |
| nvidia | `bionemo-kermt-monitor` | - |
| nvidia | `bionemo-kermt-pretrain-scratch` | - |
| nvidia | `bionemo-kermt-setup` | - |
| nvidia | `bionemo-molmim-nim` | - |
| nvidia | `bionemo-msa-search-nim` | - |
| nvidia | `bionemo-msa-structure-prediction-pipeline` | - |
| nvidia | `bionemo-nvmolkit-usage` | - |
| nvidia | `bionemo-openfold2-nim` | - |
| nvidia | `bionemo-openfold3-nim` | - |
| nvidia | `bionemo-parabricks` | - |
| nvidia | `bionemo-proteinmpnn-nim` | - |
| nvidia | `bionemo-rfd4-proteina-nim` | - |
| nvidia | `bionemo-rfdiffusion-nim` | - |

## Holoscan sensor product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `holoscan-app-debug-build-run` | - |
| nvidia | `holoscan-install-conda` | - |
| nvidia | `holoscan-install-container` | - |
| nvidia | `holoscan-install-debian` | - |
| nvidia | `holoscan-install-source` | - |
| nvidia | `holoscan-install-wheel` | - |
| nvidia | `holoscan-module-lifecycle` | - |
| nvidia | `holoscan-setup` | - |
| nvidia | `hsb-app` | - |
| nvidia | `hsb-flash` | - |
| nvidia | `hsb-ip-create-top` | - |
| nvidia | `hsb-ip-def` | - |
| nvidia | `hsb-ip-packetizer` | - |
| nvidia | `hsb-setup` | - |
| nvidia | `hsb-test` | - |

## "business or media operations

| Source | Skill | Upstream type |
|---|---|---|
| ecc | `article-writing` | - |
| ecc | `automation-audit-ops` | - |
| ecc | `blender-motion-state-inspection` | - |
| ecc | `brand-discovery` | - |
| ecc | `brand-voice` | - |
| ecc | `carrier-relationship-management` | - |
| ecc | `competitive-platform-analysis` | - |
| ecc | `competitive-report-structure` | - |
| ecc | `content-engine` | - |
| ecc | `counterparty-channel-discipline` | - |
| ecc | `crosspost` | - |
| ecc | `customer-billing-ops` | - |
| ecc | `customs-trade-compliance` | - |
| ecc | `email-ops` | - |
| ecc | `energy-procurement` | - |
| ecc | `enterprise-agent-ops` | - |
| ecc | `esign-field-placement` | - |
| ecc | `finance-billing-ops` | - |
| ecc | `google-workspace-ops` | - |
| ecc | `growth-log` | - |
| ecc | `inventory-demand-planning` | - |
| ecc | `investor-materials` | - |
| ecc | `investor-outreach` | - |
| ecc | `ios-icon-gen` | - |
| ecc | `jira-integration` | - |
| ecc | `knowledge-ops` | - |
| ecc | `lead-intelligence` | - |
| ecc | `logistics-exception-management` | - |
| ecc | `mailtrap-email-integration` | - |
| ecc | `manim-video` | - |
| ecc | `market-research` | - |
| ecc | `marketing-campaign` | - |
| ecc | `master-agreement-generator` | - |
| ecc | `messages-ops` | - |
| ecc | `nutrient-document-processing` | - |
| ecc | `production-scheduling` | - |
| ecc | `quality-nonconformance` | - |
| ecc | `remotion-video-creation` | - |
| ecc | `research-ops` | - |
| ecc | `returns-reverse-logistics` | - |
| ecc | `seo` | - |
| ecc | `short-video-distribution` | - |
| ecc | `social-graph-ranker` | - |
| ecc | `social-publisher` | - |
| ecc | `tasteforge-video` | - |
| ecc | `unified-notifications-ops` | - |
| ecc | `video-editing` | - |
| ecc | `videodb` | - |
| ecc | `visa-doc-translate` | - |
| ecc | `x-api` | - |

## "domain-specific or single-vendor

| Source | Skill | Upstream type |
|---|---|---|
| ecc | `agent-payment-x402` | - |
| ecc | `agent-runtime-gateway-smoke-test` | - |
| ecc | `bengali-nlp` | - |
| ecc | `cisco-ios-patterns` | - |
| ecc | `data-throughput-accelerator` | - |
| ecc | `deepseek-harness-setup` | - |
| ecc | `defi-amm-security` | - |
| ecc | `evm-token-decimals` | - |
| ecc | `exa-search` | - |
| ecc | `fal-ai-media` | - |
| ecc | `flox-environments` | - |
| ecc | `foundation-models-on-device` | - |
| ecc | `generating-python-installer` | - |
| ecc | `healthcare-cdss-patterns` | - |
| ecc | `healthcare-emr-patterns` | - |
| ecc | `healthcare-eval-harness` | - |
| ecc | `healthcare-phi-compliance` | - |
| ecc | `hipaa-compliance` | - |
| ecc | `homelab-network-readiness` | - |
| ecc | `homelab-network-setup` | - |
| ecc | `homelab-pihole-dns` | - |
| ecc | `homelab-vlan-segmentation` | - |
| ecc | `homelab-wireguard-vpn` | - |
| ecc | `ito-baskets` | - |
| ecc | `ito-compute` | - |
| ecc | `ito-inference` | - |
| ecc | `ito-training` | - |
| ecc | `llm-trading-agent-security` | - |
| ecc | `netmiko-ssh-automation` | - |
| ecc | `network-bgp-diagnostics` | - |
| ecc | `network-config-validation` | - |
| ecc | `network-interface-health` | - |
| ecc | `nodejs-keccak256` | - |
| ecc | `osint-investigation` | - |
| ecc | `prediction-market-oracle-research` | - |
| ecc | `prediction-market-risk-review` | - |
| ecc | `roundhouse-x402` | - |
| ecc | `scientific-db-openalex-database` | - |
| ecc | `scientific-db-pubmed-database` | - |
| ecc | `scientific-db-uspto-database` | - |
| ecc | `scientific-pkg-gget` | - |
| ecc | `scientific-thinking-literature-review` | - |
| ecc | `scientific-thinking-scholar-evaluation` | - |
| ecc | `security-bounty-hunter` | - |
| ecc | `tinystruct-patterns` | - |
| ecc | `yoruba-localization-testing` | - |

## "ECC runtime

| Source | Skill | Upstream type |
|---|---|---|
| ecc | `agent-harness-construction` | - |
| ecc | `agent-sort` | - |
| ecc | `agentic-os` | - |
| ecc | `autonomous-agent-harness` | - |
| ecc | `autonomous-loops` | - |
| ecc | `ck` | - |
| ecc | `config-gc` | - |
| ecc | `config-health` | - |
| ecc | `configure-ecc` | - |
| ecc | `connections-optimizer` | - |
| ecc | `continuous-agent-loop` | - |
| ecc | `continuous-learning` | - |
| ecc | `continuous-learning-v2` | - |
| ecc | `cost-tracking` | - |
| ecc | `council` | - |
| ecc | `council-multi-model` | - |
| ecc | `dev-team` | - |
| ecc | `devfleet` | - |
| ecc | `dmux-workflows` | - |
| ecc | `dynamic-workflow-mode` | - |
| ecc | `ecc-contribution-review` | - |
| ecc | `ecc-guide` | - |
| ecc | `ecc-recipes` | - |
| ecc | `ecc-tools-cost-audit` | - |
| ecc | `gan-style-harness` | - |
| ecc | `gateguard` | - |
| ecc | `hermes-imports` | - |
| ecc | `leanrea` | - |
| ecc | `loop-design-check` | - |
| ecc | `module-governance` | - |
| ecc | `module-regression` | - |
| ecc | `nanoclaw-repl` | - |
| ecc | `nasiko-control-plane` | - |
| ecc | `openclaw-persona-forge` | - |
| ecc | `operator-approval-loop` | - |
| ecc | `orch-add-feature` | - |
| ecc | `orch-build-mvp` | - |
| ecc | `orch-change-feature` | - |
| ecc | `orch-fix-defect` | - |
| ecc | `orch-pipeline` | - |
| ecc | `orch-refine-code` | - |
| ecc | `parallel-execution-optimizer` | - |
| ecc | `plan-canvas` | - |
| ecc | `plan-orchestrate` | - |
| ecc | `plankton-code-quality` | - |
| ecc | `platform-factory` | - |
| ecc | `product-capability` | - |
| ecc | `product-lens` | - |
| ecc | `project-flow-ops` | - |
| ecc | `ralphinho-rfc-pipeline` | - |
| ecc | `santa-method` | - |
| ecc | `skill-comply` | - |
| ecc | `story-lifecycle` | - |
| ecc | `strategic-compact` | - |
| ecc | `taste` | - |
| ecc | `taste-application` | - |
| ecc | `taste-distillation` | - |
| ecc | `team-agent-orchestration` | - |
| ecc | `team-builder` | - |
| ecc | `terminal-opener` | - |
| ecc | `terminal-ops` | - |
| ecc | `test-collaboration` | - |
| ecc | `token-card` | - |
| ecc | `ui-canvas` | - |
| ecc | `ui-demo` | - |
| ecc | `ui-to-vue` | - |
| ecc | `uncloud` | - |
| ecc | `unified-memory` | - |

## NIM microservice ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `nim-benchmark` | - |
| nvidia | `nim-deploy` | - |
| nvidia | `nim-select` | - |
| nvidia | `nim-smoke-check` | - |
| nvidia | `nim-tune` | - |

## TAO toolkit product ops

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `tao-analyze-changenet-rca` | - |
| nvidia | `tao-analyze-detection-kpi` | - |
| nvidia | `tao-analyze-gaps-od-map` | - |
| nvidia | `tao-analyze-gaps-visual-changenet` | - |
| nvidia | `tao-analyze-gaps-vlm-bcq` | - |
| nvidia | `tao-artifacts` | - |
| nvidia | `tao-convert-dataset-format` | - |
| nvidia | `tao-data-io` | - |
| nvidia | `tao-finetune-anomalygennext` | - |
| nvidia | `tao-finetune-clip` | - |
| nvidia | `tao-finetune-cosmos-embed` | - |
| nvidia | `tao-finetune-cosmos-reason` | - |
| nvidia | `tao-finetune-huggingface-model` | - |
| nvidia | `tao-finetune-kumo-anomaly` | - |
| nvidia | `tao-finetune-kumo-forecast` | - |
| nvidia | `tao-finetune-video-clip` | - |
| nvidia | `tao-generate-anomalies` | - |
| nvidia | `tao-generate-image-embeddings` | - |
| nvidia | `tao-generate-image-grounding` | - |
| nvidia | `tao-generate-od-defects` | - |
| nvidia | `tao-generate-referring-expressions` | - |
| nvidia | `tao-generate-video-reasoning-annotations` | - |
| nvidia | `tao-launch-workflow` | - |
| nvidia | `tao-list-capabilities` | - |
| nvidia | `tao-mine-aoi-images` | - |
| nvidia | `tao-mine-nearest-neighbors` | - |
| nvidia | `tao-mine-od-images` | - |
| nvidia | `tao-port-huggingface-model` | - |
| nvidia | `tao-prepare-anomalygennext-inputs` | - |
| nvidia | `tao-route-visual-changenet-samples` | - |
| nvidia | `tao-run-automl` | - |
| nvidia | `tao-run-automl-deft-pipeline` | - |
| nvidia | `tao-run-deft-aoi` | - |
| nvidia | `tao-run-deft-aoi-cosmos3` | - |
| nvidia | `tao-run-deft-cr-its-mining` | - |
| nvidia | `tao-run-deft-object-detection` | - |
| nvidia | `tao-run-deft-od-aoi` | - |
| nvidia | `tao-run-deft-pas` | - |
| nvidia | `tao-run-dinov3-ssl-deft` | - |
| nvidia | `tao-run-inference-service` | - |
| nvidia | `tao-run-on-brev` | - |
| nvidia | `tao-run-on-docker` | - |
| nvidia | `tao-run-on-kubernetes` | - |
| nvidia | `tao-run-on-slurm` | - |
| nvidia | `tao-run-on-virtualenv` | - |
| nvidia | `tao-setup` | - |
| nvidia | `tao-setup-nvidia-gpu-host` | - |
| nvidia | `tao-token-efficient-execution` | - |
| nvidia | `tao-train-action-recognition` | - |
| nvidia | `tao-train-bevfusion` | - |
| nvidia | `tao-train-centerpose` | - |
| nvidia | `tao-train-codetr` | - |
| nvidia | `tao-train-deformable-detr` | - |
| nvidia | `tao-train-depth-anything-v2` | - |
| nvidia | `tao-train-dino` | - |
| nvidia | `tao-train-dinov3` | - |
| nvidia | `tao-train-fast-foundation-stereo` | - |
| nvidia | `tao-train-foundation-stereo` | - |
| nvidia | `tao-train-grounding-dino` | - |
| nvidia | `tao-train-image-classification` | - |
| nvidia | `tao-train-mask-auto-encoder` | - |
| nvidia | `tao-train-mask-auto-label` | - |
| nvidia | `tao-train-mask-grounding-dino` | - |
| nvidia | `tao-train-mask2former` | - |
| nvidia | `tao-train-metric-learning-recognition` | - |
| nvidia | `tao-train-nvdinov2` | - |
| nvidia | `tao-train-nvpanoptix3d` | - |
| nvidia | `tao-train-ocdnet` | - |
| nvidia | `tao-train-ocrnet` | - |
| nvidia | `tao-train-oneformer` | - |
| nvidia | `tao-train-optical-inspection` | - |
| nvidia | `tao-train-pointpillars` | - |
| nvidia | `tao-train-pose-classification` | - |
| nvidia | `tao-train-reid` | - |
| nvidia | `tao-train-rtdetr` | - |
| nvidia | `tao-train-segformer` | - |
| nvidia | `tao-train-single-step` | - |
| nvidia | `tao-train-sparse4d` | - |
| nvidia | `tao-train-visual-changenet` | - |
| nvidia | `tao-validate-dataset-format` | - |
| nvidia | `tao-validate-recipe-transfer` | - |

## vendor catalog tooling

| Source | Skill | Upstream type |
|---|---|---|
| nvidia | `nvidia-skill-finder` | - |

## Reopening an exclusion

An entry moves out of this register only when its reason no longer applies: the product gains the capability it assumes, the domain becomes part of Foundry's scope, or the resource can be re-authored with the machinery stripped out. In that case the skill returns to the inventory as a `rewrite` candidate and gets its own design conversation — it does not become a `port`.
