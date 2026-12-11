---
title: "Portfolio & Case Studies"
layout: "portfolio"
translationKey: "portfolio"
slug: "portfolio"
description: "Production case studies across Platform Engineering, Multi-Account AWS, Kubernetes, Terraform/Terragrunt, Go CLI/MCP tooling, and Observability."
lead: "Real-world engineering projects spanning multi-account AWS landing zones, Internal Developer Platforms (IDPs), deterministic Go verification tooling, and FinOps optimization."

projects:
  - title: "Enterprise AWS Blueprint"
    subtitle: "Multi-Account AWS Landing Zone, EKS, Karpenter & KEDA"
    summary: "Monolithic AWS accounts, uncontrolled EC2 compute expenditure, and slow cluster autoscaling during sudden traffic spikes."
    architecture: "Multi-account topology via AWS Organizations and modular Terraform/Terragrunt DRY patterns, Amazon EKS with Karpenter JIT node provisioning, KEDA event-driven scaling, and Prometheus telemetry."
    impact: "Reduced simulated idle compute capacity by up to 40% with sub-minute autoscaling response."
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"]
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
    summary: "Multi-cloud sprawl, fragmented governance, and high developer cognitive load on Day-0 provisioning."
    architecture: "Day-0 multi-cloud (AWS/OCI) landing zones via OpenTofu and Terragrunt built with structured agentic workflows, paired with a centralized Platform Hub running Backstage IDP, Keycloak SSO, ArgoCD GitOps, and centralized observability."
    impact: "100% automated Day-0 provisioning and 80% faster new microservice onboarding and scaffolding in lab benchmarks."
    tags: ["Kubernetes", "Terraform", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/valinor-infra"

  - title: "Simple Machine"
    subtitle: "Deterministic Dev Environments via IaC"
    summary: "'Works on my machine' bottlenecks and days lost onboarding developers onto inconsistent local setups."
    architecture: "Declarative Vagrant, Terraform, and Ansible pipelines standardizing local-to-cloud environment parity."
    impact: "80% reduction in developer setup time and complete elimination of local configuration drift."
    tags: ["Terraform", "CI/CD"]
    repo_url: "https://github.com/lazarovbonifacio/simple_machine"

  - title: "Projeto Asus Brasil — IMD/UFRN"
    subtitle: "DevOps Engineer in R&D Program (2019 & 2025 Editions)"
    summary: "Need for standardized continuous integration environments, automated test infrastructure, and reliable R&D software delivery."
    architecture: "Automated Linux environments, Docker containers, Git workflows, and GitLab CI pipelines for continuous build and test validation."
    impact: "Earned a re-invitation to the 2025 cohort following strong technical performance in the 2019 edition."
    tags: ["CI/CD", "Observability"]

  - title: "Production Cloud Modernization & Resilience — Kuberlink"
    subtitle: "EKS, Karpenter, Security Hardening, AI Agents & Incident Response"
    summary: "Need to elevate production availability, reduce compute waste, centralize observability, and protect multi-account AWS workloads against critical incidents and cyberattacks."
    architecture: "Redundant multi-AZ architecture with automated failover using Karpenter, Terraform, and AWS (EKS, ECS, EC2, RDS, Lambda, OpenSearch); Grafana Loki logging and DR/restore drills across AWS Organizations/Control Tower/Transit Gateway; VPC segmentation, AWS Secrets Manager, and least-privilege IAM; plus a Gemini Enterprise Agent for weekly automated AWS audits."
    impact: "Achieved 99.95% availability while cutting EC2 spend by $2,000/mo, cut MTTR by 35%, improved main front-end Apdex from 0.6 to 0.9, and halted a credential-leak cyberattack within 8 hours."
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"]
---
