---
title: "Portfolio & Case Studies"
layout: "portfolio"
translationKey: "portfolio"
slug: "portfolio"
description: "Production case studies across Platform Engineering, Multi-Account AWS, Kubernetes, Terraform/Terragrunt, Go CLI/MCP tooling, and Observability."
lead: "Real-world engineering projects spanning multi-account AWS landing zones, Internal Developer Platforms (IDPs), deterministic Go verification tooling, and FinOps optimization."

projects:
  - title: "Enterprise AWS Blueprint"
    subtitle: "Multi-Account AWS Landing Zone, EKS, Organizations and SCP"
    summary: "Production-grade, DRY Infrastructure-as-Code (OpenTofu + Terragrunt) blueprint for a 6-account AWS Landing Zone with AWS Organizations, Service Control Policies (SCPs), hub-and-spoke networking, Amazon EKS clusters with Managed Node Groups and hybrid native addons, and Ansible wave-based orchestration."
    architecture: "6-account AWS Organizations topology (management, security, shared-services, network, workload-dev, workload-prod) with OUs, SCPs, and cross-account assume_role isolation; DRY OpenTofu/Terragrunt
    (live/root.hcl + live/_envcommon/); Hub-and-Spoke Networking (Multi-AZ VPCs, Transit Gateway via AWS RAM, Site-to-Site VPN); Amazon EKS with Managed Node Groups (IMDSv2 + encrypted EBS) and before/post-compute addons;
    Security & Compliance (Trivy CIS scanning, KMS-encrypted S3 remote state, DR plan, and Ansible wave orchestration)."
    impact: "Eliminates multi-account IaC boilerplate via DRY Terragrunt patterns, enforces CIS/IMDSv2/SCP guardrails by default, and supports full end-to-end local simulation via Floci + remote S3 state in ~5 minutes."
    tags: ["AWS", "Kubernetes", "OpenTofu", "Terragrunt", "Ansible", "CI/CD", "Security"]
    repo_url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"

  - title: "DevOps Preflight MCP"
    subtitle: "Deterministic Verification CLI & Model Context Protocol (MCP) Server in Go"
    summary: "High-risk Kubernetes cluster upgrades and silent CRD/API deprecations causing production outages."
    architecture: "High-performance Go CLI and MCP server enforcing deterministic OpenAPI v3 AST diffing, JSON Schema validation over Helm/EKS manifests, and automated preflight safety scoring for CI/CD and AI coding agents."
    impact: "Prevented breaking CRD and API deprecation failures inside CI/CD pipelines with automated preflight gating."
    tags: ["Go", "Kubernetes", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/devops-preflight-mcp"

  - title: "Valinor Multi-Cloud Platform"
    subtitle: "Multi-Cloud Landing Zone & Internal Developer Platform (IDP)"
    summary: "Multi-cloud sprawl, fragmented governance across providers, lack of FinOps guardrails on ephemeral environments, and high developer cognitive load on Day-0."
    architecture: "Multi-cloud landing zones (AWS, GCP, Azure, and OCI) built with OpenTofu and DRY Terragrunt, integrated into a Hub-and-Spoke Kubernetes Platform Hub running the Valinor Portal (Go), Keycloak SSO, Argo CD
    GitOps, Kyverno (PSS Restricted), Velero, Trivy Operator, a 60-minute TTL FinOps Reaper, and centralized observability (Prometheus, Grafana, and Loki), validated locally with k3s and Floci."
    impact: "Automated Day-0 provisioning with unified governance, waste reduction through strict 60-minute ephemeral environment expiration, and zero-cloud-cost local E2E validation."
    tags: ["Kubernetes", "OpenTofu", "Terragrunt", "GitOps", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/valinor-platform"

  - title: "Simple Machine"
    subtitle: "Deterministic Dev Environments via IaC"
    summary: "'Works on my machine' bottlenecks and days lost onboarding developers onto inconsistent local setups."
    architecture: "Declarative Vagrant, Terraform, and Ansible pipelines standardizing local-to-cloud environment parity."
    impact: "80% reduction in developer setup time and complete elimination of local configuration drift."
    tags: ["Terraform", "CI/CD"]
    repo_url: "https://github.com/lazarovbonifacio/simple_machine"
---
