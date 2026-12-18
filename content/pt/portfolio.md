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
    summary: "Proliferação multi-cloud, governança fragmentada entre provedores e alta carga cognitiva para desenvolvedores no Day-0."
    architecture: "Landing zones Day-0 multi-cloud (AWS/OCI) com OpenTofu e Terragrunt construídas via fluxos agênticos estruturados, integradas a um Platform Hub centralizado executando Backstage IDP, Keycloak SSO, ArgoCD GitOps e observabilidade centralizada."
    impact: "Provisionamento Day-0 100% automatizado e onboarding/scaffolding de novos microsserviços 80% mais rápido em ambiente de laboratório."
    tags: ["Kubernetes", "Terraform", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/valinor-infra"

  - title: "Simple Machine"
    subtitle: "Ambientes Determinísticos de Desenvolvimento via IaC"
    summary: "Gargalos de 'funciona na minha máquina' e dias perdidos no setup manual de ambientes locais de engenharia."
    architecture: "Pipelines declarativos combinando Vagrant, Terraform e Ansible para garantir paridade determinística entre estações locais e ambientes cloud."
    impact: "Redução de 80% no tempo de setup de novos engenheiros e eliminação completa de drift de configuração local."
    tags: ["Terraform", "CI/CD"]
    repo_url: "https://github.com/lazarovbonifacio/simple_machine"
---
