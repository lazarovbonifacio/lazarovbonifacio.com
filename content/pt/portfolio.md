---
title: "Portfólio & Estudos de Caso"
layout: "portfolio"
translationKey: "portfolio"
slug: "portfolio"
description: "Estudos de caso de Engenharia de Plataforma, Cloud AWS Multi-Account, Kubernetes, Terraform/Terragrunt, ferramentas em Go e Observabilidade."
lead: "Projetos reais de arquitetura cloud, plataformas internas de desenvolvedor (IDPs), automação determinística em Go e redução de custos em produção."

projects:
  - title: "Enterprise AWS Blueprint"
    subtitle: "Multi-Account AWS Landing Zone, EKS, Organizations and SCP"
    summary: "Production-grade, DRY Infrastructure-as-Code (OpenTofu + Terragrunt) blueprint for multi-account with AWS Organizations, Service Control Policies (SCPs), hub-and-spoke networking, and Amazon EKS clusters with Managed Node Groups and native EKS addons."
    architecture: "Multi-account topology via AWS Organizations and modular Terraform/Terragrunt DRY patterns, Amazon EKS, Hub-and-Spoke Networking, Amazon EKS + Managed Node Groups, Security & Compliance"
    impact: "Reduced simulated idle compute capacity by up to 40% with sub-minute autoscaling response."
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"

  - title: "DevOps Preflight MCP"
    subtitle: "CLI Determinística em Go & Servidor Model Context Protocol (MCP)"
    summary: "Upgrades de clusters Kubernetes de alto risco e depreciações silenciosas de APIs/CRDs causando quebras em produção."
    architecture: "CLI de alta performance e servidor MCP em Go executando diffing determinístico de AST sobre OpenAPI v3, validação de JSON Schema contra manifests Helm/EKS e score de segurança para pipelines CI/CD e agentes de IA."
    impact: "Eliminação de quebras de CRDs e falhas por depreciação de APIs em pipelines de CI/CD com validação prévia determinística."
    tags: ["Go", "Kubernetes", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/devops-preflight-mcp"

  - title: "Valinor Multi-Cloud Platform"
    subtitle: "Landing Zone Multi-Cloud & Internal Developer Platform (IDP)"
    summary: "Proliferação multi-cloud, governança fragmentada entre provedores, ausência de controle FinOps em ambientes efêmeros e alta carga cognitiva para desenvolvedores no Day-0."
    architecture: "Landing zones multi-cloud (AWS, GCP, Azure e OCI) com OpenTofu e Terragrunt DRY, integradas a um Platform Hub Hub-and-Spoke em Kubernetes executando Portal Valinor (Go), Keycloak SSO, Argo CD GitOps,
    Kyverno (PSS Restricted), Velero, Trivy Operator, FinOps Reaper (TTL de 60 min) e observabilidade centralizada (Prometheus, Grafana e Loki), com validação local via k3s e Floci."
    impact: "Provisionamento Day-0 automatizado com governança unificada, redução de desperdício via expiração automática de ambientes efêmeros em 60 minutos e testes E2E locais sem custo em nuvem."
    tags: ["Kubernetes", "OpenTofu", "Terragrunt", "GitOps", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/valinor-platform"

  - title: "Simple Machine"
    subtitle: "Ambientes Determinísticos de Desenvolvimento via IaC"
    summary: "Gargalos de 'funciona na minha máquina' e dias perdidos no setup manual de ambientes locais de engenharia."
    architecture: "Pipelines declarativos combinando Vagrant, Terraform e Ansible para garantir paridade determinística entre estações locais e ambientes cloud."
    impact: "Redução de 80% no tempo de setup de novos engenheiros e eliminação completa de drift de configuração local."
    tags: ["Terraform", "CI/CD"]
    repo_url: "https://github.com/lazarovbonifacio/simple_machine"
---
