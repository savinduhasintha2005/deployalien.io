import { DailyDoc } from '../models';

export const FOUNDATIONS_DOCS: DailyDoc[] = [
  {
    id: 'doc-devops-containers-k8s-terraform',
    day: 10,
    date: 'Daily Drop #10',
    title: 'DevOps: Docker GPU Containers, Kubernetes & Terraform IaC',
    category: 'devops',
    categoryLabel: 'DevOps',
    level: 'Intermediate',
    readTime: '9 min read',
    summary:
      'Build reproducible CUDA Docker images, provision GPU node pools with Terraform, and schedule Pods with NVIDIA GPU Operator.',
    tags: ['DevOps', 'Docker', 'Kubernetes', 'Terraform'],
    sections: [
      {
        id: 'sec-1-docker-gpu',
        heading: '1. Lean CUDA Docker Images',
        body: 'Keep container startup fast by layering PyTorch/vLLM runtime bases separately from model weights. Mount Hugging Face caches from local NVMe or PVC instead of baking 40GB weights into the image.',
        bullets: [
          'Use multi-stage builds for C++/CUDA extensions.',
          'Run with nvidia-container-toolkit (--gpus all) locally.',
        ],
      },
      {
        id: 'sec-2-k8s-terraform',
        heading: '2. Terraform + Kubernetes GPU Node Pools',
        body: 'Provision tainted GPU node groups in Terraform so CPU-only microservices never steal expensive A100/H100 capacity.',
        codeTitle: 'gpu-pod.yaml',
        codeSnippet: `apiVersion: v1
kind: Pod
metadata:
  name: vllm-worker
spec:
  tolerations:
    - key: nvidia.com/gpu
      operator: Exists
      effect: NoSchedule
  containers:
    - name: vllm
      image: vllm/vllm-openai:latest
      resources:
        limits:
          nvidia.com/gpu: 1`,
      },
    ],
  },
  {
    id: 'doc-cloud-aws-infra',
    day: 9,
    date: 'Daily Drop #09',
    title: 'Cloud: AWS GPU Instances, Placement Groups & S3 Throughput',
    category: 'cloud',
    categoryLabel: 'Cloud',
    level: 'Intermediate',
    readTime: '8 min read',
    summary:
      'Design low-latency AWS cloud infrastructure for AI workloads using cluster placement groups, EFA networking, and S3 Express.',
    tags: ['Cloud', 'AWS', 'S3', 'EFA'],
    sections: [
      {
        id: 'sec-1-aws-compute',
        heading: '1. Selecting AWS GPU Families & Placement Groups',
        body: 'Inference workloads target g5/g6e (L4/L40S) while distributed training relies on p4d/p5 (A100/H100) inside Cluster Placement Groups with Elastic Fabric Adapter (EFA).',
        bullets: [
          'Keep training nodes inside a single AZ placement group to minimize hop latency.',
          'Use Spot Capacity Blocks or Reserved Instances to cut GPU spend by 40–60%.',
        ],
      },
      {
        id: 'sec-2-s3-streaming',
        heading: '2. Feeding GPUs from Cloud Object Storage',
        body: 'Stream sharded Parquet/WebDataset chunks directly from S3 with multipart range requests rather than copying terabytes onto EBS volumes.',
        codeTitle: 'aws-gpu-check.sh',
        codeSnippet: `aws ec2 describe-instance-types --filters "Name=instance-type,Values=g6e.*,p5.*" \\
  --query "InstanceTypes[].{Type:InstanceType,GPUs:GpuInfo.Gpus[0].Count,VRAM:GpuInfo.Gpus[0].MemoryInfo.SizeInMiB}"`,
      },
    ],
  },
  {
    id: 'doc-networking-tcp-dns-http-ssh',
    day: 8,
    date: 'Daily Drop #08',
    title: 'Networking: TCP/IP, DNS, HTTP/SSE & SSH Tunnels for AI Clusters',
    category: 'networking',
    categoryLabel: 'Networking',
    level: 'Beginner',
    readTime: '8 min read',
    summary:
      'Master core networking protocols powering LLM streaming APIs (HTTP/SSE), service discovery (DNS), packet routing (TCP/IP), and secure SSH bastion access.',
    tags: ['Networking', 'TCP/IP', 'DNS', 'HTTP', 'SSH'],
    sections: [
      {
        id: 'sec-1-http-sse',
        heading: '1. HTTP/1.1, HTTP/2 & Server-Sent Events (SSE)',
        body: 'LLM APIs stream tokens over persistent HTTP connections using Server-Sent Events (text/event-stream). Reverse proxies must disable response buffering or tokens stall until completion.',
        bullets: [
          'Set proxy_buffering off in Nginx/Envoy for real-time token streaming.',
          'Tune idle connection timeouts above long-context prefill duration.',
        ],
      },
      {
        id: 'sec-2-ssh-dns',
        heading: '2. DNS Discovery & SSH Port Forwarding',
        body: 'Inspect cluster DNS resolution and securely forward remote Prometheus, Grafana, or Jupyter ports over SSH.',
        codeTitle: 'net-debug.sh',
        codeSnippet: `dig +short vllm-svc.ai-prod.svc.cluster.local
ssh -N -L 9090:localhost:9090 -L 3000:localhost:3000 ubuntu@gpu-bastion
curl -N https://api.example.com/v1/chat/completions -d '{"stream":true}'`,
      },
    ],
  },
  {
    id: 'doc-systems-linux-bash-python-go',
    day: 7,
    date: 'Daily Drop #07',
    title: 'Systems: Linux, Bash, Python & Go for Infrastructure Tooling',
    category: 'systems',
    categoryLabel: 'Systems',
    level: 'Beginner',
    readTime: '8 min read',
    summary:
      'Combine Linux kernel inspection, Bash automation, Python orchestration scripts, and Go control-plane daemons.',
    tags: ['Systems', 'Linux', 'Bash', 'Python', 'Go'],
    sections: [
      {
        id: 'sec-1-linux-bash',
        heading: '1. Linux & Bash Node Diagnostics',
        body: 'Every AI infra engineer needs fast command-line triage for stuck GPU processes, OOM kills, full NVMe disks, and NUMA imbalances.',
        bullets: [
          'Check dmesg -T for kernel OOM killer and NVRM XID messages.',
          'Use ss -tulpn and lsof to trace occupied serving ports.',
        ],
      },
      {
        id: 'sec-2-python-go',
        heading: '2. When to Use Python vs Go',
        body: 'Use Python for PyTorch/CUDA/Ray data pipelines and benchmarks; use Go for high-concurrency Kubernetes operators, API gateways, and sidecar exporters.',
        codeTitle: 'node-triage.sh',
        codeSnippet: `nvidia-smi --query-gpu=index,name,utilization.gpu,memory.used --format=csv
dmesg -T | grep -iE "oom|xid|nvrm" | tail -n 20
numactl --hardware`,
      },
    ],
  },
  {
    id: 'doc-cs-os-memory-processes-arch',
    day: 6,
    date: 'Daily Drop #06',
    title: 'Computer Science: OS, Memory, Processes & System Architecture',
    category: 'cs',
    categoryLabel: 'Computer Science',
    level: 'Beginner',
    readTime: '9 min read',
    summary:
      'Understand virtual memory, page tables, processes vs threads, and CPU-to-GPU architecture fundamentals.',
    tags: ['Computer Science', 'OS', 'Memory', 'Processes', 'Architecture'],
    sections: [
      {
        id: 'sec-1-memory-os',
        heading: '1. Virtual Memory, Paging & Host-to-Device DMA',
        body: 'OS virtual memory maps contiguous virtual addresses onto physical pages. Pinning host RAM (mlock / pinned memory) lets GPU DMA engines copy training batches over PCIe without extra CPU copies.',
        bullets: [
          'L1/L2/L3 CPU caches vs GPU SRAM/HBM bandwidth tradeoffs.',
          'Page faults and swap thrashing collapse dataloader throughput.',
        ],
      },
      {
        id: 'sec-2-processes',
        heading: '2. Processes, Threads & Shared Memory (/dev/shm)',
        body: 'PyTorch distributed workers spawn one OS process per GPU rank and exchange tensors via POSIX shared memory (/dev/shm) or NCCL sockets.',
        codeTitle: 'inspect-mem-proc.sh',
        codeSnippet: `df -h /dev/shm
ps -eLo pid,tid,psr,comm | grep python
free -h && cat /proc/meminfo | grep -i huge`,
      },
    ],
  },
];
