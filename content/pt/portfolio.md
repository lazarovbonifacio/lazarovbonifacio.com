---
title: "Portfólio & Estudos de Caso"
layout: "portfolio"
translationKey: "portfolio"
slug: "portfolio"
description: "Estudos de caso de Engenharia de Plataforma, Cloud AWS Multi-Account, Kubernetes, Terraform/Terragrunt, ferramentas em Go e Observabilidade."
lead: "Projetos reais de arquitetura cloud, plataformas internas de desenvolvedor (IDPs), automação determinística em Go e redução de custos em produção."

projects:
  - title: "Enterprise AWS Blueprint"
    subtitle: "Landing Zone AWS Multi-Account, EKS, Karpenter & KEDA"
    summary: "Contas AWS monolíticas com desperdício de computação e escalabilidade lenta sob picos repentinos de tráfego."
    architecture: "Topologia multi-account com AWS Organizations, padrões DRY em Terraform/Terragrunt, Amazon EKS com provisionamento just-in-time via Karpenter e autoscaling orientado a eventos com KEDA, além de telemetria Prometheus."
    impact: "Redução da capacidade ociosa simulada de computação em até 40% com resposta de autoscaling abaixo de 1 minuto."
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

  - title: "Projeto Asus Brasil — IMD/UFRN"
    subtitle: "Engenheiro DevOps em Pesquisa & Desenvolvimento (Edições 2019 e 2025)"
    summary: "Necessidade de ambientes padronizados de integração contínua, testes automatizados e entrega confiável para times de P&D."
    architecture: "Automação de ambientes Linux, containers Docker, fluxos Git e pipelines em GitLab CI para integração e validação contínua."
    impact: "Convidado a retornar para a edição de 2025 pelo desempenho técnico na edição de 2019."
    tags: ["CI/CD", "Observability"]

  - title: "Modernização Cloud & Resiliência em Produção — Kuberlink"
    subtitle: "EKS, Karpenter, Hardening de Segurança, Agentes de IA & Resposta a Incidentes"
    summary: "Necessidade de elevar a disponibilidade em produção, reduzir custos de computação, centralizar observabilidade e proteger workloads multi-account contra incidentes críticos e ataques cibernéticos."
    architecture: "Arquitetura redundante multi-AZ com failover automático via Karpenter, Terraform e AWS (EKS, ECS, EC2, RDS, Lambda, OpenSearch); logs com Grafana Loki e testes de DR/restore em AWS Organizations/Control Tower/Transit Gateway; segmentação de VPC, Secrets Manager e IAM Least Privilege; além de Gemini Enterprise Agent para relatórios semanais automatizados."
    impact: "99,95% de disponibilidade com redução de US$ 2.000/mês em EC2, queda de 35% no MTTR, melhoria do Apdex de 0,6 para 0,9 e contenção de ataque cibernético em 8 horas."
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"]
---
