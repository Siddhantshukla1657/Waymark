---
id: cloud-compute-storage-iam
title: Cloud fundamentals (IAM, VPC, compute, and object storage)
kind: learn
stage: core
baseHours: 14
prerequisites:
  - linux-fundamentals
  - networking-and-dns
lastReviewed: "2026-12-16"
summary: Provision least-privilege IAM roles, virtual private networks, compute instances, and S3 object storage without surprise cloud bills.
whyItMatters: Cloud breaches and runaway bills almost always trace back to sloppy IAM permissions, wide-open security groups, or missing billing alerts.
whatToLearn:
  - Identity and Access Management (IAM users, roles, least privilege, no root keys)
  - Virtual networks (VPC, public vs private subnets, security groups, firewall rules)
  - Compute models (VMs, managed containers, serverless functions) and S3 object storage
  - Setting hard billing budgets and alerts before provisioning resources
howToLearn:
  - mode: read
    guidance: Study AWS Skill Builder Cloud Practitioner essentials or Cloudflare/DigitalOcean VPC + IAM guides.
  - mode: build
    guidance: Configure a billing alert first, then deploy a static asset bucket (private + CDN) and a locked-down VM accessible only via SSH key on a dedicated IAM role.
proofOfSkill: Design and explain a two-subnet architecture (public reverse proxy, private database subnet) with least-privilege IAM policy JSON granting read-only access to one S3 prefix.
commonMistakes:
  - Using root account credentials or attaching AdministratorAccess to application servers
  - Opening port 5432 or 22 to 0.0.0.0/0 on database and server security groups
  - Forgetting to set a $5 billing budget alert before experimenting with cloud services
resources:
  - title: AWS IAM Best Practices Documentation
    url: https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html
    type: read
    free: true
    checkedOn: "2026-12"
  - title: AWS VPC — How Amazon VPC Works
    url: https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html
    type: read
    free: true
    checkedOn: "2026-12"
---

The moment you open a cloud account, set a **billing budget alert** before launching anything else. Right after that, lock down the root account with MFA, stop using it for daily work, and create least-privilege **IAM roles** scoped strictly to the exact resources an application needs.

Organize network boundaries intentionally: put public load balancers in a **public subnet**, keep databases and internal workers in **private subnets** with zero public IP addresses, and use security groups as strict allowlists—never expose `5432` (Postgres) or `6379` (Redis) to `0.0.0.0/0`.

Store uploaded user files, backups, and static assets in durable **object storage** (like S3 or R2) rather than local VM disks so servers remain disposable and easy to scale.

```json
{
  "Effect": "Allow",
  "Action": ["s3:GetObject", "s3:PutObject"],
  "Resource": "arn:aws:s3:::waymark-uploads-prod/*"
}
```

### Recap
- Set billing alarms immediately and enforce least-privilege IAM roles—never ship root or admin keys.
- Isolate databases in private subnets and restrict security group rules to known source groups/IPs.
- Keep application servers stateless by storing uploads and backups in object storage.
