import { DailyDoc } from '../models';

export const AI_PRODUCTION_DOCS: DailyDoc[] = [
  {
    id: 'doc-monitoring-prometheus-grafana',
    day: 15,
    date: 'Daily Drop #15',
    title: 'Monitoring: Prometheus Scraping & Grafana GPU Fleet Dashboards',
    category: 'monitoring',
    categoryLabel: 'Monitoring',
    level: 'Intermediate',
    readTime: '9 min read',
    summary:
      'Wire NVIDIA DCGM Exporter and vLLM /metrics endpoints into Prometheus and build actionable Grafana SLO alerts.',
    tags: ['Monitoring', 'Prometheus', 'Grafana', 'DCGM'],
    sections: [
      {
        id: 'sec-1-prometheus',
        heading: '1. Scraping DCGM & Inference Metrics in Prometheus',
        body: 'Combine hardware telemetry (SM occupancy, HBM temperature, XID errors) with LLM serving metrics (TTFT, ITL, waiting queue depth) in a single Prometheus scrape pipeline.',
        bullets: [
          'DCGM_FI_PROF_GR_ENGINE_ACTIVE detects idle allocated GPUs.',
          'vllm:num_requests_waiting reveals saturation before timeouts occur.',
        ],
      },
      {
        id: 'sec-2-grafana-alert',
        heading: '2. Grafana Panels & Critical Alert Rules',
        body: 'Alert immediately on hardware XID faults and sustained queue growth.',
        codeTitle: 'prometheus-rules.yaml',
        codeSnippet: `- alert: HighVllmQueueDepth
  expr: avg_over_time(vllm:num_requests_waiting[2m]) > 20
  for: 2m
  labels:
    severity: warning
  annotations:
    summary: "vLLM queue depth exceeds 20 requests — autoscale replicas"`,
      },
    ],
  },
  {
    id: 'doc-llm-vllm-ray-rag',
    day: 14,
    date: 'Daily Drop #14',
    title: 'LLM Systems: vLLM PagedAttention, Ray Serve & RAG Pipelines',
    category: 'llm',
    categoryLabel: 'LLM',
    level: 'Intermediate',
    readTime: '10 min read',
    summary:
      'Architect production LLM platforms combining vLLM continuous batching, Ray Serve autoscaling, and low-latency RAG retrieval.',
    tags: ['LLM', 'vLLM', 'Ray', 'RAG'],
    sections: [
      {
        id: 'sec-1-vllm-kv',
        heading: '1. vLLM PagedAttention & Prefix Caching',
        body: 'PagedAttention splits KV-cache tensors into 16-token blocks, eliminating internal fragmentation and sharing system-prompt KV blocks across concurrent RAG queries.',
        bullets: [
          'Enable --enable-prefix-caching for multi-turn chat and RAG templates.',
          'Use --enable-chunked-prefill to protect decode ITL latency.',
        ],
      },
      {
        id: 'sec-2-ray-rag',
        heading: '2. Scaling Multi-Replica Serving with Ray & RAG',
        body: 'Ray Serve orchestrates embedding workers, vector retrieval, rerankers, and vLLM replicas independently so CPU/retrieval scaling never blocks GPU inference.',
        codeTitle: 'vllm-rag-serve.sh',
        codeSnippet: `vllm serve meta-llama/Llama-3.1-70B-Instruct \\
  --tensor-parallel-size 4 \\
  --kv-cache-dtype fp8 \\
  --enable-prefix-caching \\
  --enable-chunked-prefill`,
      },
    ],
  },
  {
    id: 'doc-mlops-mlflow-serving',
    day: 13,
    date: 'Daily Drop #13',
    title: 'MLOps: MLflow Experiment Lineage & Production Model Serving',
    category: 'mlops',
    categoryLabel: 'MLOps',
    level: 'Intermediate',
    readTime: '8 min read',
    summary:
      'Track hyperparameters, datasets, and eval metrics in MLflow Model Registry and promote validated models to canary serving.',
    tags: ['MLOps', 'MLflow', 'Model Serving', 'Registry'],
    sections: [
      {
        id: 'sec-1-mlflow-lineage',
        heading: '1. Model Registry & Reproducible Lineage',
        body: 'Every fine-tuned checkpoint should record dataset hash, base model SHA, training loss curve, and eval scores in MLflow before touching production.',
        bullets: [
          'Use MLflow aliases (@champion, @challenger) instead of mutable stage names.',
          'Gate promotion on automated eval benchmarks and latency budgets.',
        ],
      },
      {
        id: 'sec-2-serving-gate',
        heading: '2. Registering & Serving Validated Artifacts',
        body: 'Log artifacts to S3-backed MLflow tracking and pull @champion weights on serving startup.',
        codeTitle: 'mlflow-register.py',
        codeSnippet: `import mlflow

mlflow.set_tracking_uri("https://mlflow.internal.ai")
with mlflow.start_run(run_name="llama-sft-v4"):
    mlflow.log_params({"lr": 2e-5, "lora_r": 16, "dtype": "bf16"})
    mlflow.log_metric("eval_pass_rate", 0.91)`,
      },
    ],
  },
  {
    id: 'doc-gpu-cuda-parallel',
    day: 12,
    date: 'Daily Drop #12',
    title: 'GPU: CUDA Execution Model & Parallel Computing Fundamentals',
    category: 'gpu',
    categoryLabel: 'GPU',
    level: 'Beginner',
    readTime: '8 min read',
    summary:
      'Understand grids, thread blocks, warps, shared memory, and CUDA Graphs for high-utilization parallel computing.',
    tags: ['GPU', 'CUDA', 'Parallel Computing', 'Tensor Cores'],
    sections: [
      {
        id: 'sec-1-warps',
        heading: '1. Grids, Blocks, Warps & Coalesced Memory',
        body: 'GPUs execute 32-thread warps in SIMT lockstep on Streaming Multiprocessors (SMs). Coalesced HBM reads and shared-memory tiling keep Tensor Cores fed.',
        bullets: [
          'Global HBM bandwidth is ~3.35 TB/s on H100 vs ~30+ TB/s in on-chip SRAM.',
          'Kernel fusion (FlashAttention) avoids round-trips to HBM.',
        ],
      },
      {
        id: 'sec-2-cuda-graphs',
        heading: '2. Eliminating Kernel Launch Overhead with CUDA Graphs',
        body: 'Capture static decode-step kernel sequences once and replay them with microsecond CPU overhead.',
        codeTitle: 'cuda-graph.py',
        codeSnippet: `g = torch.cuda.CUDAGraph()
with torch.cuda.graph(g):
    static_logits = model(static_tokens, static_kv)

for _ in range(decode_steps):
    g.replay()`,
      },
    ],
  },
  {
    id: 'doc-aiml-pytorch-transformers',
    day: 11,
    date: 'Daily Drop #11',
    title: 'AI / ML: PyTorch FSDP2 & Transformer Memory Optimization',
    category: 'aiml',
    categoryLabel: 'AI / ML',
    level: 'Intermediate',
    readTime: '9 min read',
    summary:
      'Calculate Transformer parameter, gradient, optimizer, and activation memory in PyTorch and scale training with BF16 + FSDP2.',
    tags: ['AI / ML', 'PyTorch', 'Transformers', 'FSDP2'],
    sections: [
      {
        id: 'sec-1-transformer-math',
        heading: '1. Transformer Training Memory Breakdown',
        body: 'Mixed-precision AdamW requires 16–18 bytes per parameter across BF16 weights, gradients, and FP32 master optimizer states—far exceeding raw parameter count.',
        bullets: [
          'Use BF16 mixed precision + activation checkpointing to fit larger batches.',
          'Shard parameters, gradients, and optimizer states across N GPUs with FSDP2.',
        ],
      },
      {
        id: 'sec-2-torchrun',
        heading: '2. Launching Distributed PyTorch Jobs',
        body: 'Launch multi-GPU Transformer training with torchrun and verify GPU utilization.',
        codeTitle: 'launch-fsdp.sh',
        codeSnippet: `torchrun --nproc_per_node=4 train_transformer.py \\
  --model meta-llama/Llama-3.2-3B \\
  --dtype bf16 \\
  --fsdp2 \\
  --activation-checkpointing`,
      },
    ],
  },
];
