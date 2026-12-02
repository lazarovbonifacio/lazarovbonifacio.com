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
    architecture: "Topologia multi-account com AWS Organizations, módulos DRY em Terraform/Terragrunt, Amazon EKS com provisionamento just-in-time via Karpenter e autoscaling orientado a eventos com KEDA, além de telemetria Prometheus."
    impact: "Redução de até 40% na capacidade ociosa e nos gastos de computação EC2 com resposta de autoscaling abaixo de 1 minuto."
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"

  - title: "DevOps Preflight MCP"
    subtitle: "CLI Determinística em Go & Servidor Model Context Protocol (MCP)"
    summary: "Upgrades de clusters Kubernetes de alto risco e depreciações silenciosas de APIs/CRDs causando quebras em produção."
    architecture: "CLI de alta performance e servidor MCP em Go executando diffing determinístico de AST sobre OpenAPI v3, validação de JSON Schema contra manifests Helm/EKS e score de segurança para pipelines CI/CD e agentes de IA."
    impact: "Zero incidentes por depreciação de APIs/CRDs em upgrades validados e eliminação de quebras recorrentes em pipelines."
    tags: ["Go", "Kubernetes", "CI/CD", "Observability"]
    repo_url: "https://github.com/lazarovbonifacio/devops-prefight-mcp"

  - title: "Valinor Multi-Cloud Platform"
    subtitle: "Landing Zone Multi-Cloud & Internal Developer Platform (IDP)"
    summary: "Proliferação multi-cloud, governança fragmentada entre provedores e alta carga cognitiva para desenvolvedores no Day-0."
    architecture: "Landing zones Day-0 multi-cloud com OpenTofu e Terragrunt integradas a um Platform Hub centralizado em GKE executando Backstage IDP, Keycloak SSO, ArgoCD GitOps e observabilidade centralizada."
    impact: "Provisionamento Day-0 100% automatizado e redução de 80% no tempo de onboarding e scaffolding de novos microsserviços."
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
    architecture: "Automação de ambientes Linux, containers Docker, fluxos Git, pipelines de CI/CD e coleta de métricas de execução para validação contínua."
    impact: "Convidado a retornar para uma segunda edição do programa pelo alto desempenho técnico e confiabilidade das entregas."
    tags: ["CI/CD", "Observability"]

  - title: "Modernização Cloud & Resiliência em Produção — Kuberlink"
    subtitle: "EKS, Karpenter, Hardening de Segurança & Resposta a Incidentes"
    summary: "Necessidade de elevar a disponibilidade de plataforma produtiva, reduzir custos de computação e proteger workloads contra incidentes críticos e ataques em produção."
    architecture: "Implementação de Karpenter em Amazon EKS com ajustes em nível de provedor cloud via Terraform, otimização de pipelines e fluxos de release em conjunto com o time de desenvolvimento, segmentação de rede em VPC, AWS Secrets Manager e IAM Least Privilege."
    impact: "Disponibilidade elevada para Tier II com redução de US$ 500/mês em EC2, melhoria do Apdex do front-end principal de 0,6 para 0,9 e liderança da contenção e recuperação durante ataque cibernético em produção."
    tags: ["AWS", "Kubernetes", "Terraform", "CI/CD", "Observability"]
---
