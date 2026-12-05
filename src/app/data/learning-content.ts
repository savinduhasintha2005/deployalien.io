export * from './models';
export { DAILY_DOCS } from './docs';

import {
  GroundStage,
  InfraLab,
  LearningDomain,
  LearningTrack,
  RoadmapPhase,
  StackPillar,
} from './models';

export const LEARNING_DOMAINS: LearningDomain[] = [
  {
    id: 'cs',
    order: 1,
    name: 'Computer Science',
    shortLabel: 'CS Core',
    phase: 'Foundations',
    summary:
      'OS primitives, virtual memory, processes/threads, and CPU-to-GPU architecture fundamentals.',
    subcategories: ['OS', 'memory', 'processes', 'architecture'],
  },
  {
    id: 'systems',
    order: 2,
    name: 'Systems',
    shortLabel: 'Systems',
    phase: 'Foundations',
    summary:
      'Linux internals, Bash automation, Python tooling, and Go control-plane services.',
    subcategories: ['Linux', 'Bash', 'Python', 'Go'],
  },
  {
    id: 'networking',
    order: 3,
    name: 'Networking',
    shortLabel: 'Networking',
    phase: 'Foundations',
    summary:
      'Core protocols for service discovery, streaming LLM APIs, and secure remote node access.',
    subcategories: ['TCP/IP', 'DNS', 'HTTP', 'SSH'],
  },
  {
    id: 'cloud',
    order: 4,
    name: 'Cloud',
    shortLabel: 'Cloud',
    phase: 'Platform',
    summary:
      'AWS GPU compute, VPC placement groups, IAM, and scalable cloud infrastructure.',
    subcategories: ['AWS', 'cloud infrastructure'],
  },
  {
    id: 'devops',
    order: 5,
    name: 'DevOps',
    shortLabel: 'DevOps',
    phase: 'Platform',
    summary:
      'Containerized workloads with Docker, Kubernetes orchestration, and Terraform IaC.',
    subcategories: ['Docker', 'Kubernetes', 'Terraform'],
  },
  {
    id: 'aiml',
    order: 6,
    name: 'AI / ML',
    shortLabel: 'AI / ML',
    phase: 'AI & Silicon',
    summary:
      'PyTorch execution internals, mixed precision, and Transformer model architectures.',
    subcategories: ['PyTorch', 'Transformers'],
  },
  {
    id: 'gpu',
    order: 7,
    name: 'GPU',
    shortLabel: 'GPU',
    phase: 'AI & Silicon',
    summary:
      'CUDA programming model, kernel execution, NVLink, and high-throughput parallel computing.',
    subcategories: ['CUDA', 'parallel computing'],
  },
  {
    id: 'mlops',
    order: 8,
    name: 'MLOps',
    shortLabel: 'MLOps',
    phase: 'Production',
    summary:
      'MLflow experiment tracking, model registry lineage, and reliable model serving.',
    subcategories: ['MLflow', 'model serving'],
  },
  {
    id: 'llm',
    order: 9,
    name: 'LLM',
    shortLabel: 'LLM',
    phase: 'Production',
    summary:
      'vLLM PagedAttention inference, Ray distributed scaling, and production RAG systems.',
    subcategories: ['vLLM', 'Ray', 'RAG'],
  },
  {
    id: 'monitoring',
    order: 10,
    name: 'Monitoring',
    shortLabel: 'Monitoring',
    phase: 'Production',
    summary:
      'Prometheus metrics scraping, DCGM GPU telemetry, and Grafana SLO dashboards.',
    subcategories: ['Prometheus', 'Grafana'],
  },
];

export const GROUND_STAGES: GroundStage[] = [
  {
    step: 1,
    title: 'Linux',
    summary: 'Processes, memory, Bash triage, TCP/IP, DNS & SSH on GPU hosts.',
    mappedDomains: ['cs', 'systems', 'networking'],
    targetRoute: '/docs',
    targetTopic: 'systems',
  },
  {
    step: 2,
    title: 'Containers',
    summary: 'Docker images, CUDA runtime layers, and nvidia-container-toolkit.',
    mappedDomains: ['devops'],
    targetRoute: '/docs',
    targetTopic: 'devops',
  },
  {
    step: 3,
    title: 'Kubernetes',
    summary: 'Pods, Services, Terraform node pools, AWS VPCs, and scheduling.',
    mappedDomains: ['cloud', 'devops'],
    targetRoute: '/docs',
    targetTopic: 'cloud',
  },
  {
    step: 4,
    title: 'Model on a GPU',
    summary: 'Run PyTorch & Transformers on CUDA GPUs, measure VRAM & parallel compute.',
    mappedDomains: ['aiml', 'gpu'],
    targetRoute: '/labs',
  },
  {
    step: 5,
    title: 'Serving',
    summary: 'Serve LLMs with vLLM, PagedAttention, Ray Serve, MLflow & RAG.',
    mappedDomains: ['mlops', 'llm'],
    targetRoute: '/docs',
    targetTopic: 'llm',
  },
  {
    step: 6,
    title: 'GPUs on Kubernetes',
    summary: 'NVIDIA GPU Operator, MIG slicing, Helm charts, and Kueue scheduling.',
    mappedDomains: ['devops', 'gpu'],
    targetRoute: '/labs',
  },
  {
    step: 7,
    title: 'Production',
    summary: 'Prometheus + Grafana dashboards, DCGM alerts, and TTFT/ITL SLOs.',
    mappedDomains: ['monitoring'],
    targetRoute: '/docs',
    targetTopic: 'monitoring',
  },
];

export const STACK_PILLARS: StackPillar[] = [
  {
    id: 'systems',
    name: 'Systems & Linux',
    shortLabel: 'Linux / Bash',
    description: 'Linux, Bash, Python, and Go infrastructure tooling.',
  },
  {
    id: 'networking',
    name: 'Networking',
    shortLabel: 'TCP / HTTP',
    description: 'TCP/IP, DNS, HTTP/SSE streaming, and SSH tunnels.',
  },
  {
    id: 'devops',
    name: 'Cloud & DevOps',
    shortLabel: 'K8s / Docker',
    description: 'AWS, Docker, Kubernetes, and Terraform IaC.',
  },
  {
    id: 'gpu',
    name: 'GPU & AI/ML',
    shortLabel: 'CUDA / PyTorch',
    description: 'PyTorch, Transformers, CUDA, and parallel computing.',
  },
  {
    id: 'llm',
    name: 'LLM & MLOps',
    shortLabel: 'vLLM / Ray',
    description: 'MLflow, model serving, vLLM, Ray, and RAG.',
  },
  {
    id: 'monitoring',
    name: 'Monitoring',
    shortLabel: 'Prometheus',
    description: 'Prometheus, DCGM GPU telemetry, and Grafana alerts.',
  },
];

export const FEATURED_LABS: InfraLab[] = [
  {
    id: 'lab-vllm-video-bench',
    day: 15,
    domain: 'llm',
    domainLabel: 'LLM',
    title: 'VLLM KV-CACHE & THROUGHPUT BENCHMARK',
    subtitle: 'Practical walkthrough: PagedAttention tuning, prefix caching & Prometheus metrics.',
    summary:
      'Watch the full terminal walkthrough and follow the step-by-step lab documentation to benchmark TTFT, ITL, and KV-cache hit rates under concurrent traffic.',
    accentLabel: 'LAB 01 // SERVING',
    metricBadge: '2.8x TOK/S',
    difficulty: 'Intermediate',
    duration: '35 min',
    hardware: '1x A100 80GB or L40S',
    videoType: 'placeholder',
    videoUrl: '',
    videoDuration: '18:42',
    videoCaption:
      'Lab Video 01 — Live terminal recording: launching vLLM with FP8 KV-cache, running ShareGPT benchmarks, and inspecting Prometheus metrics.',
    tags: ['Video + Docs', 'vLLM', 'Prometheus', 'LLM'],
    docSections: [
      {
        heading: 'Lab Objective & Architecture',
        content:
          'You will stand up an OpenAI-compatible vLLM inference server, enable prefix caching + chunked prefill, and measure latency tail behavior under 12 req/s concurrency.',
        bullets: [
          'Verify baseline VRAM allocation and available KV blocks at startup.',
          'Observe TTFT reduction when shared system prompts hit the prefix cache.',
        ],
      },
      {
        heading: 'Prerequisites & Environment',
        content:
          'Requires Python 3.11+, CUDA 12.x drivers, and Hugging Face access to Qwen2.5-14B-Instruct (or swap any open-weights model matching your GPU VRAM).',
      },
    ],
    steps: [
      {
        title: 'Launch vLLM with prefix caching & metrics',
        command:
          'vllm serve Qwen/Qwen2.5-14B-Instruct --enable-prefix-caching --enable-chunked-prefill --port 8000',
        note: 'Exposes /metrics on port 8000 for kv_cache_usage_perc and request queue depth.',
      },
      {
        title: 'Run concurrent benchmark workload',
        command:
          'python3 -m vllm.entrypoints.openai.api_server_benchmark --model Qwen/Qwen2.5-14B-Instruct --num-prompts 500 --request-rate 12',
        note: 'Measures Time-To-First-Token (TTFT p99) and Inter-Token Latency (ITL).',
      },
      {
        title: 'Inspect live KV-cache & prefix cache hits',
        command: 'curl -s http://localhost:8000/metrics | grep -E "prefix_cache|gpu_cache_usage"',
        note: 'Verify prefix caching hits above 60% for shared system prompt workloads.',
      },
    ],
  },
  {
    id: 'lab-k8s-gpu-monitoring',
    day: 14,
    domain: 'monitoring',
    domainLabel: 'Monitoring',
    title: 'K8S GPU OPERATOR + GRAFANA MONITORING',
    subtitle: 'Practical video lab: Deploying Helm GPU Operator, Prometheus & Grafana alerts.',
    summary:
      'Install NVIDIA GPU Operator on Kubernetes, inspect allocatable GPUs, and stream real-time SM activity, memory clock, and XID fault telemetry to Grafana.',
    accentLabel: 'LAB 02 // GPUS ON K8S',
    metricBadge: '99.4% UPTIME',
    difficulty: 'Production',
    duration: '45 min',
    hardware: 'K8s Cluster + NVIDIA Node',
    videoType: 'placeholder',
    videoUrl: '',
    videoDuration: '22:15',
    videoCaption:
      'Lab Video 02 — End-to-end Helm deployment of NVIDIA GPU Operator and live Grafana dashboard walk-through.',
    tags: ['Video + Docs', 'Kubernetes', 'Prometheus', 'Grafana'],
    docSections: [
      {
        heading: 'Lab Objective & Architecture',
        content:
          'Build automated visibility into every GPU node in your cluster so thermal throttling, ECC memory errors, and idle GPU allocations trigger instant alerts.',
        bullets: [
          'Deploy GPU Operator DaemonSets cleanly without host driver drift.',
          'Scrape DCGM metrics on port 9400 into Prometheus.',
        ],
      },
      {
        heading: 'Verification Checklist',
        content:
          'Confirm kube-scheduler sees nvidia.com/gpu resources and verify active metric samples from DCGM Exporter before attaching Grafana panels.',
      },
    ],
    steps: [
      {
        title: 'Install NVIDIA GPU Operator via Helm',
        command:
          'helm install gpu-operator nvidia/gpu-operator -n gpu-operator --create-namespace --set driver.enabled=true',
        note: 'Provisions device plugin, container toolkit, and DCGM exporter DaemonSets.',
      },
      {
        title: 'Verify allocatable GPUs on cluster nodes',
        command:
          'kubectl get nodes -o jsonpath="{range .items[*]}{.metadata.name}: {.status.allocatable}\\n{end}"',
        note: 'Confirms nvidia.com/gpu capacity is advertised to kube-scheduler.',
      },
      {
        title: 'Port-forward DCGM telemetry endpoint',
        command: 'kubectl -n gpu-operator port-forward svc/nvidia-dcgm-exporter 9400:9400',
        note: 'Inspect DCGM_FI_PROF_GR_ENGINE_ACTIVE and DCGM_FI_DEV_GPU_TEMP.',
      },
    ],
  },
  {
    id: 'lab-gpu-fsdp-profiling',
    day: 13,
    domain: 'gpu',
    domainLabel: 'GPU',
    title: 'MODEL ON A GPU: PYTORCH + CUDA PROFILING',
    subtitle: 'Practical video + docs: Running Transformers on CUDA & Nsight timeline inspection.',
    summary:
      'Run a PyTorch Transformer workload across multiple CUDA GPUs, capture an Nsight Systems trace, and inspect parallel compute utilization.',
    accentLabel: 'LAB 03 // MODEL ON GPU',
    metricBadge: '54% MFU',
    difficulty: 'Starter',
    duration: '30 min',
    hardware: '1x–8x CUDA GPUs',
    videoType: 'placeholder',
    videoUrl: '',
    videoDuration: '16:10',
    videoCaption:
      'Lab Video 03 — Running PyTorch Transformers on CUDA GPUs and inspecting Nsight Systems kernel timelines.',
    tags: ['Video + Docs', 'PyTorch', 'CUDA', 'Nsight'],
    docSections: [
      {
        heading: 'Lab Objective & Architecture',
        content:
          'Bridge DevOps & AI engineering by launching containerized PyTorch models on GPUs, verifying NCCL bandwidth, and inspecting GPU kernel efficiency.',
      },
      {
        heading: 'What to Look For in Nsight',
        content:
          'Healthy parallel training overlaps communication streams with compute kernels. Large gaps between kernels point to CPU dataloader or I/O bottlenecks.',
      },
    ],
    steps: [
      {
        title: 'Run NCCL bandwidth baseline',
        command: 'nccl-tests/build/all_reduce_perf -b 16M -e 1G -f 2 -g 4',
        note: 'Establishes hardware NVLink/PCIe bus bandwidth ceiling.',
      },
      {
        title: 'Launch FSDP2 training with trace capture',
        command: 'torchrun --nproc_per_node=4 train_fsdp2.py --compile --bf16 --trace-dir ./traces',
        note: 'Captures kernel + NCCL collective timeline on rank 0.',
      },
      {
        title: 'Summarize top GPU kernels with nsys',
        command: 'nsys stats --report cuda_gpu_kern_sum ./traces/rank0.nsys-rep',
        note: 'Compare collective runtime against FlashAttention & GEMM kernels.',
      },
    ],
  },
];

export const LEARNING_TRACKS: LearningTrack[] = [
  {
    id: 'track-1',
    badge: 'Track 01',
    title: 'CS, Systems & Network',
    modulesCount: 'Domains 01–03',
    focus: 'OS, Linux, Bash, Python, Go, TCP/IP, DNS, HTTP, SSH',
  },
  {
    id: 'track-2',
    badge: 'Track 02',
    title: 'Cloud, DevOps & GPU',
    modulesCount: 'Domains 04–07',
    focus: 'AWS, Docker, K8s, Terraform, PyTorch, CUDA',
  },
  {
    id: 'track-3',
    badge: 'Track 03',
    title: 'MLOps, LLM & Monitor',
    modulesCount: 'Domains 08–10',
    focus: 'MLflow, Model Serving, vLLM, Ray, RAG, Prometheus, Grafana',
  },
];

export const ROADMAP_PHASES: RoadmapPhase[] = [
  {
    id: 'phase-1',
    phase: '01–03 • CS, SYSTEMS & NETWORKING',
    timeframe: 'FOUNDATIONS',
    summary:
      'OS, memory, processes, architecture, Linux, Bash, Python, Go, TCP/IP, DNS, HTTP, and SSH.',
  },
  {
    id: 'phase-2',
    phase: '04–07 • CLOUD, DEVOPS, AI/ML & GPU',
    timeframe: 'PLATFORM & COMPUTE',
    summary:
      'AWS cloud infrastructure, Docker, Kubernetes, Terraform, PyTorch, Transformers, CUDA, and parallel computing.',
  },
  {
    id: 'phase-3',
    phase: '08–10 • MLOPS, LLM & MONITORING',
    timeframe: 'PRODUCTION AI INFRA',
    summary:
      'MLflow, model serving, vLLM, Ray, RAG, Prometheus metrics, and Grafana observability.',
  },
];
