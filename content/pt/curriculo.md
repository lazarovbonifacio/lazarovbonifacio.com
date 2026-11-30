---
title: "Currículo"
layout: "resume"
translationKey: "resume"
slug: "curriculo"
description: "Currículo ATS modelo Harvard de Lázaro V. Bonifácio — Engenheiro de Plataforma, Cloud, DevOps & SRE Sênior."

profile:
  name: "Lazaro Bonifacio"
  location: "Natal, RN, Brasil (Remoto / Híbrido)"
  phone: "+55 84 98813-5261"
  email: "contact@lazarovbonifacio.com"
  linkedin: "linkedin.com/in/lazarovbonifacio"
  github: "github.com/lazarovbonifacio"
  website: "lazarovbonifacio.com"

tracks:
  platform:
    headline: "Engenheiro de Plataforma Sênior | AWS • Kubernetes (EKS) • Terraform/Terragrunt • GitOps (ArgoCD) • Go & Python"
    summary: "Engenheiro de Plataforma Sênior com mais de 6 anos de experiência em Sistemas e Infraestrutura de TI e mais de 4 anos dedicados à Engenharia de Plataforma, Kubernetes e AWS. Histórico comprovado na construção de Plataformas Internas de Desenvolvedor (IDPs com Backstage, ArgoCD e Helm), arquitetura de landing zones AWS multi-account (Terraform, Terragrunt, OpenTofu), desenvolvimento de CLIs e ferramentas determinísticas em Go e Python, e otimização de FinOps (redução de 32% em EC2 com Karpenter e instâncias Spot, e queda do lead time de deploy de 2 dias para menos de 30 minutos)."
  sre:
    headline: "Site Reliability Engineer (SRE) Sênior | Kubernetes • AWS • Observabilidade (LGTM/OTel) • Go • Terraform"
    summary: "Site Reliability Engineer (SRE) Sênior com mais de 6 anos de experiência em Sistemas e Infraestrutura de TI, incluindo mais de 4 anos dedicados a SRE, Engenharia de Plataforma, Kubernetes (EKS) e AWS. Histórico comprovado em planejamento de capacidade, observabilidade full-stack (Prometheus, Grafana, LGTM Stack, OpenTelemetry, ELK, Zabbix), resposta a incidentes, plantão (on-call) e condução de blameless postmortems — reduzindo falhas recorrentes de pipeline em 40%, o MTTR em 35% e custos de computação EC2 em 32% com Karpenter e instâncias Spot. Forte domínio de automação e eliminação de toil com Go, Python, Terraform/Terragrunt e GitOps (ArgoCD)."

skills:
  - tracks: ["all"]
    text: "**Cloud & Redes:** AWS (Organizations, Control Tower, EKS, EC2, VPC, Transit Gateway, IAM, S3, RDS, Lambda, OpenSearch), OCI, Linux, Redes (DNS, TLS, CIDR, Load Balancing)."
  - tracks: ["all"]
    text: "**Kubernetes & Orquestração:** Kubernetes (EKS, GKE — Scheduling, Upgrades, Multi-Tenancy), Karpenter, Helm (Charts Reutilizáveis), ArgoCD (GitOps), Docker, ECS, Backstage (IDP)."
  - tracks: ["all"]
    text: "**Infraestrutura como Código (IaC):** Terraform (Módulos Reutilizáveis, State Management), Terragrunt (Padrões DRY Multi-Account), OpenTofu, Ansible."
  - tracks: ["all"]
    text: "**CI/CD & Automação:** GitHub Actions, GitLab CI, Bitbucket Pipelines, ArgoCD, Go (CLIs de Plataforma, AST Diffing, MCP Servers), Python (Automação Cloud, Boto3), Bash, SQL."
  - tracks: ["all"]
    text: "**Observabilidade & SRE:** Prometheus, Grafana, LGTM Stack (Loki, Tempo, Mimir), OpenTelemetry, ELK / OpenSearch, Zabbix, RCA & Blameless Postmortems."
  - tracks: ["platform", "sre"]
    text: "**Segurança & Governança (DevSecOps):** IAM Least Privilege, AWS Secrets Manager, Conformidade CIS, Detecção de Drift, Guardrails de Pipeline, FinOps."

experience:
  - company: "Kuberlink"
    location: "São Paulo, Brasil (Remoto)"
    dates: "Abr 2025 – Presente"
    context: "Parceira AWS/GCP especializada em Soluções Cloud e Modernização de Plataformas Corporativas"
    role_platform: "Engenheiro de Plataforma / DevOps Sênior"
    role_sre: "Site Reliability Engineer (SRE) / Engenheiro de Plataforma Sênior"
    bullets:
      - tracks: ["all"]
        text: "**Padronizei** o provisionamento e a governança de ambientes cloud corporativos, **alcançando 100% de conformidade CIS e bootstrapping reproduzível em mais de 10 contas cloud**, utilizando **AWS (Organizations, EKS, EC2, S3, IAM, RDS, VPC), Terraform, Terragrunt e OpenTofu**."
      - tracks: ["all"]
        text: "**Acelerei** a cadência de entregas contínuas de aplicações em produção, **sustentando 99,9% de disponibilidade da plataforma de release**, por meio de pipelines declarativos em **GitHub Actions, GitLab CI, Bitbucket Pipelines, Helm e ArgoCD (GitOps)**."
      - tracks: ["all"]
        text: "**Eliminei** gargalos de diagnóstico e quebras em mudanças críticas de produção, **reduzindo falhas recorrentes de pipeline em 40% e o MTTR em 35%**, ao liderar war rooms, RCAs, blameless postmortems e criar verificações determinísticas em **Go, Python, Prometheus e LGTM Stack**."
      - tracks: ["platform", "sre"]
        text: "**Fortaleci** a postura de segurança e o isolamento de workloads nos ambientes cloud dos clientes, **reduzindo a superfície de ataque em produção**, aplicando **segmentação de rede em VPC, controles de acesso em EKS, AWS Secrets Manager e IAM Least Privilege via Terraform**."
      - tracks: ["platform", "sre"]
        text: "**Acelerei** a resolução de pontos problemáticos de engenharia e a evolução das ferramentas internas de plataforma, **sendo reconhecido pelas equipes de desenvolvimento, segurança e infraestrutura pela agilidade e qualidade técnica**, ao atuar em estreita colaboração com os times e incorporar **ferramentas de IA no fluxo diário de diagnóstico, criação de automações e evolução de infraestrutura**."

  - company: "Akross"
    location: "Rio de Janeiro, Brasil (Remoto)"
    dates: "Ago 2023 – Mar 2025"
    context: "Software House fornecendo soluções de Plataforma de Entrega de Serviços de alto tráfego para a Claro Telecom"
    role_platform: "Engenheiro de Plataforma / Infraestrutura"
    role_sre: "Site Reliability Engineer (SRE) / Engenheiro de Infraestrutura"
    bullets:
      - tracks: ["all"]
        text: "**Sustentei** a confiabilidade e a escalabilidade da plataforma de serviços digitais de alto tráfego da Claro Telecom, **conquistando a titularidade técnica dos clusters de missão crítica sem incidentes severos em eventos de pico**, operando **AWS (EKS, EC2, VPC) e Linux**."
      - tracks: ["all"]
        text: "**Otimizei** a capacidade computacional e a eficiência financeira dos clusters em produção, **reduzindo os gastos mensais de computação EC2 em 32% (~US$ 35.000/mês de economia)**, utilizando **Karpenter (bin-packing dinâmico) e frotas EC2 Spot**."
      - tracks: ["all"]
        text: "**Desbloqueei** o fluxo de entrega de software e o provisionamento de ambientes de preview em self-service, **reduzindo o lead time de deploy de 2 dias para menos de 30 minutos em mais de 30 microsserviços**, com **Helm Charts reutilizáveis, Docker e ArgoCD (GitOps)**."
      - tracks: ["all"]
        text: "**Conduzi** o planejamento de capacidade, o dimensionamento (scaling) e a modernização de componentes compartilhados da plataforma, **garantindo estabilidade operacional e absorção elástica de picos de tráfego sem degradação de performance**, utilizando **Kubernetes (EKS), AWS, Helm e métricas em Prometheus/Grafana**."

  - company: "Akross"
    location: "Rio de Janeiro, Brasil (Remoto)"
    dates: "Fev 2022 – Jul 2023"
    context: "Software House atendendo à plataforma de serviços digitais da Claro Telecom"
    role_platform: "Analista de Operações & Automação Cloud"
    role_sre: "Analista de Operações & Automação Cloud"
    bullets:
      - tracks: ["all"]
        text: "**Automatizei** procedimentos operacionais repetitivos de N2 e fluxos de trabalho em nuvem em colaboração com equipes multifuncionais, **reduzindo os custos e o esforço operacional recorrente em 15%**, utilizando **Python, Bash, Linux e AWS**."
      - tracks: ["all"]
        text: "**Reestruturei** os alertas de monitoramento com contexto detalhado e diagnóstico pré-mastigado, **permitindo que a equipe de plantão identificasse a causa raiz de imediato e reduzindo o tempo de triagem de incidentes**, utilizando **Zabbix, ELK Stack e Linux**."
      - tracks: ["platform", "sre"]
        text: "**Solucionei** incidentes complexos escalados ao N2 envolvendo regras de negócio e sustentação de serviços em produção, **destacando-me pela profundidade técnica e conquistando promoção direta para Analista de Infraestrutura**, operando **AWS, Linux, Kubernetes e Bitbucket Pipelines**."

  - company: "Bom dia Supermercado"
    location: "Natal, Brasil"
    dates: "Abr 2019 – Ago 2021"
    context: ""
    role_platform: "Especialista em Sistemas & Infraestrutura de TI"
    role_sre: "Especialista em Sistemas & Infraestrutura de TI"
    bullets:
      - tracks: ["all"]
        text: "**Garanti** a continuidade operacional de servidores locais, redes e sistemas de PDV de missão crítica, **mantendo 99,9% de disponibilidade e zero downtime não programado em períodos de pico**, administrando **Linux, Windows Server, infraestrutura de rede (DNS/DHCP/VLAN) e rotinas de backup**."

career_break:
  title: "Pausa Planejada para Transição de Carreira & Especialização em Cloud/DevOps"
  location: "Natal, Brasil"
  dates: "Set 2021 – Jan 2022"
  text: "**Dediquei** período integral à transição de infraestrutura on-premises para Engenharia Cloud e DevOps, **conquistando ingresso na Graduação em Engenharia DevOps e contratação imediata para operação cloud AWS na Akross**, por meio de projetos práticos com **AWS, Linux, Docker, Python e Terraform**."

projects:
  - name: "Enterprise AWS Blueprint"
    url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"
    subtitle: "Arquitetura AWS Multi-Account Modular (Terraform/Terragrunt), EKS, Karpenter, KEDA & Guardrails"
    tracks: ["all"]
    text: "**Arquitetei** uma landing zone AWS multi-account pronta para produção, **reduzindo a capacidade ociosa de computação em até 40%**, utilizando **AWS (Organizations, EKS, EC2, VPC, IAM, S3, RDS), padrões DRY em Terraform/Terragrunt, Karpenter e KEDA**."
  - name: "DevOps Preflight MCP"
    url: "https://github.com/lazarovbonifacio/devops-prefight-mcp"
    subtitle: "CLI Determinística de Verificação Kubernetes/Helm & Servidor MCP em Go"
    tracks: ["all"]
    text: "**Desenvolvi** uma ferramenta de verificação determinística de upgrades de cluster, **eliminando quebras de CRDs e falhas por depreciação de APIs em pipelines de CI/CD**, utilizando **Go (Golang), AST Diffing OpenAPI v3, JSON Schema, Helm, EKS e Model Context Protocol (MCP)**."
  - name: "Valinor Multi-Cloud Platform"
    url: "https://github.com/lazarovbonifacio/valinor-infra"
    subtitle: "Plataforma Interna de Desenvolvedor (IDP) Multi-Cloud com ArgoCD, Backstage, Keycloak SSO & OpenTofu"
    tracks: ["platform", "sre"]
    text: "**Construí** um Platform Hub centralizado e landing zone multi-cloud Day-0, **reduzindo o tempo de onboarding e scaffolding de novos microsserviços em 80%**, utilizando **OpenTofu, Terragrunt, ArgoCD, Backstage IDP e Keycloak SSO**."

education:
  - degree: "Pós-graduação Lato Sensu em Cibersegurança"
    institution: "Universidade Metropolitana"
    dates: "Jul 2025 – Jun 2026"
  - degree: "Pós-graduação Lato Sensu em Administração de Banco de Dados (DBA)"
    institution: "Universidade Metropolitana"
    dates: "Jan 2026 – Jun 2026"
  - degree: "Graduação Tecnológica em Engenharia DevOps"
    institution: "Universidade Metropolitana"
    dates: "Jan 2022 – Dez 2023"

certifications:
  - "**AWS Certified Developer – Associate** — Amazon Web Services (AWS)"
---
