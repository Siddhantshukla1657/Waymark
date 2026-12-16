---
id: infrastructure-as-code-terraform
title: Infrastructure as Code with Terraform
kind: learn
stage: core
baseHours: 12
prerequisites:
  - cloud-compute-storage-iam
  - git-basics
lastReviewed: "2026-12-16"
summary: Declare, preview, and version cloud networks, databases, and buckets cleanly using Terraform or OpenTofu instead of console clicking.
whyItMatters: Click-ops infrastructure drifts silently between staging and production; declarative IaC makes disaster recovery reproducible in minutes.
whatToLearn:
  - Declarative HCL syntax (providers, resources, variables, outputs)
  - The plan -> review -> apply workflow and avoiding manual console drift
  - Remote state storage with state locking so teams never corrupt state concurrently
  - Reusable modules for staging vs production environments
howToLearn:
  - mode: read
    guidance: Follow HashiCorp's official Terraform Get Started tutorials.
  - mode: build
    guidance: Define a VPC, security group, and S3 bucket in Terraform, inspect `terraform plan`, apply, modify one tag, and destroy cleanly.
proofOfSkill: Author a modular Terraform configuration creating a network + bucket + compute rule, demonstrating clean `terraform plan` diffing and full `terraform destroy` cleanup.
commonMistakes:
  - Committing terraform.tfstate (which can contain secrets) or .terraform/ directories to Git
  - Editing resources manually in the cloud console after creating them with Terraform
resources:
  - title: HashiCorp Developer — Get Started with Terraform
    url: https://developer.hashicorp.com/terraform/tutorials
    type: read
    free: true
    checkedOn: "2026-12"
  - title: OpenTofu Documentation
    url: https://opentofu.org/docs/
    type: read
    free: true
    checkedOn: "2026-12"
---

Clicking around a cloud web console feels fast the first time, until you need an identical staging environment or lose track of which security rule someone opened last month. **Infrastructure as Code (IaC)** with **Terraform** or **OpenTofu** puts networks, buckets, and servers into versioned files reviewed like application code.

Always read `terraform plan` carefully before running `apply`—pay special attention to lines marked `-/+` (*destroy and recreate*), which can wipe a database if an immutable attribute changes unexpectedly.

Store `terraform.tfstate` in encrypted **remote state** (such as S3 with locking) rather than committing state files to Git, since state files often hold sensitive outputs and passwords.

```hcl
resource "aws_s3_bucket" "backups" {
  bucket = "waymark-db-backups-${var.env}"
}
```

### Recap
- Treat infrastructure files like code: review `terraform plan` carefully for unexpected destructions (`-/+`).
- Never mix manual cloud console edits with Terraform-managed resources.
- Keep `tfstate` out of Git and store it in locked, encrypted remote storage.
