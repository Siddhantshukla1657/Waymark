---
id: kubernetes-core
title: Container orchestration and Kubernetes basics
kind: learn
stage: core
baseHours: 16
prerequisites:
  - docker-containers
  - reverse-proxies-and-tls
lastReviewed: "2026-12-16"
summary: Understand Pods, Deployments, Services, ConfigMaps, probes, and rolling updates in Kubernetes—plus when Docker Compose is enough.
whyItMatters: Cloud-native backend teams run workloads on Kubernetes; understanding its core abstractions prevents mystifying YAML copy-pasting.
whatToLearn:
  - When to use simple managed containers / Compose vs full Kubernetes
  - Pods, ReplicaSets, Deployments, rolling updates, and rollbacks
  - Services (ClusterIP, LoadBalancer) and Ingress HTTP routing
  - Liveness/readiness probes, resource requests/limits, and ConfigMaps/Secrets
howToLearn:
  - mode: read
    guidance: Read Kubernetes Official Basics tutorials and core workload concepts.
  - mode: build
    guidance: Boot a local single-node cluster (kind or minikube) and deploy a 2-replica API + Service + Readiness probe manifest.
proofOfSkill: Deploy a containerized API onto a local kind/minikube cluster with 2 replicas, working readinessProbe, rolling image update, and clean rollback.
commonMistakes:
  - Running Kubernetes for a tiny single-developer app where a $5 VM + Compose is cheaper and simpler
  - Omitting CPU/memory requests and limits, causing OOMKills or noisy-neighbor scheduling
  - Confusing livenessProbe (restart stuck container) with readinessProbe (pause traffic during boot/DB loss)
resources:
  - title: Kubernetes Official Documentation — Learn Kubernetes Basics
    url: https://kubernetes.io/docs/tutorials/kubernetes-basics/
    type: read
    free: true
    checkedOn: "2026-12"
  - title: kind (Kubernetes in Docker) Quick Start
    url: https://kind.sigs.k8s.io/docs/user/quick-start/
    type: read
    free: true
    checkedOn: "2026-12"
---

First, know when **not** to use Kubernetes: a single API and database run far cheaper and simpler on managed containers or a VM with Docker Compose. Reach for Kubernetes when multiple teams deploy dozens of microservices needing automated scheduling, self-healing replicas, and uniform ingress routing.

Think in four building blocks: a **Pod** wraps your running container(s); a **Deployment** maintains `N` healthy Pods and performs zero-downtime rolling updates; a **Service** gives shifting Pod IPs a stable virtual DNS name; and an **Ingress** routes external HTTPS paths into Services.

Always configure `readinessProbe` (so traffic waits until `/readyz` succeeds) and explicit `resources.requests`/`limits` on every production Deployment.

```yaml
readinessProbe:
  httpGet:
    path: /readyz
    port: 4000
  initialDelaySeconds: 5
```

### Recap
- Only adopt Kubernetes when multi-service scale justifies its operational complexity over simple managed containers.
- Understand Pod -> Deployment -> Service -> Ingress as the four core workload layers.
- Always define `readinessProbe` and explicit memory/CPU `requests` and `limits`.
