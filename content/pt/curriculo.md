---
title: "Currículo"
layout: "resume"
translationKey: "resume"
slug: "curriculo"
description: "Currículo ATS modelo Harvard de Lázaro V. Bonifácio — Engenheiro de Plataforma, Cloud, DevOps & SRE."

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
    headline: "Engenheiro de Plataforma | AWS • Kubernetes (EKS/ECS) • Terraform • GitOps (ArgoCD) • Python & Go"
    summary: "Engenheiro de Plataforma com mais de 7 anos de experiência em Sistemas e Infraestrutura de TI e quase 5 anos dedicados à Engenharia de Plataforma, Kubernetes (EKS/ECS) e AWS. Histórico comprovado em ambientes de alta escala (até 200 mil usuários simultâneos e 120 aplicações), arquitetura AWS multi-account (Organizations, Control Tower, Transit Gateway), automação com Terraform, Python e Ansible, e otimização de FinOps (redução de 40% em EC2 com Karpenter e Spot e queda do lead time de deploy de 2 dias para menos de 30 minutos com ArgoCD e Helm). Em projetos open-source, desenvolve CLIs em Go e Plataformas Internas de Desenvolvedor (IDPs) com Go, Terragrunt e OpenTofu."
  sre:
    headline: "Site Reliability Engineer (SRE) | Kubernetes (EKS) • AWS • Observabilidade (Prometheus, Grafana, OTel, Loki) • Terraform • Python"
    summary: "Site Reliability Engineer (SRE) com mais de 7 anos de experiência em Sistemas e Infraestrutura de TI, incluindo quase 5 anos dedicados a SRE, Engenharia de Plataforma, Kubernetes (EKS) e AWS. Histórico comprovado em planejamento de capacidade, observabilidade (Prometheus, Grafana, Loki, OpenTelemetry, ELK, Zabbix), resposta a incidentes, testes de Disaster Recovery (DR/restore) e condução de blameless postmortems — reduzindo o MTTR em 35% na Kuberlink, mantendo 99,95% de disponibilidade e cortando gastos de EC2 em 40% (~US$ 8 mil/mês) com Karpenter e Spot na Akross. Forte domínio de automação e eliminação de toil com Python (Boto3), Bash, Ansible, Terraform e GitOps (ArgoCD), além de ferramentas open-source em Go."

skills:
  - tracks: ["all"]
    text: "**Cloud & Redes:** AWS (Organizations, Control Tower, EKS, ECS, EC2, VPC, Transit Gateway, IAM, S3, RDS, Lambda, OpenSearch, Secrets Manager), OCI, Linux, Redes (DNS, TLS, CIDR, Load Balancing)."
  - tracks: ["all"]
    text: "**Kubernetes, Containers & Stateful:** Kubernetes (EKS — Scheduling, Upgrades, Workloads Stateful com Redis, Loki e Elasticsearch), Karpenter, ECS, Helm (Charts Reutilizáveis), ArgoCD (GitOps), Docker, Backstage & KEDA."
  - tracks: ["all"]
    text: "**Infraestrutura como Código (IaC):** Terraform (Módulos Reutilizáveis, State Management), Ansible; Terragrunt & OpenTofu."
  - tracks: ["all"]
    text: "**CI/CD & Automação:** GitHub Actions, Bitbucket Pipelines, ArgoCD, GitLab CI, Python (Automação Cloud, Boto3), Bash, SQL, Go (CLIs Open-Source, AST Diffing, MCP Servers)."
  - tracks: ["all"]
    text: "**Observabilidade & SRE:** Prometheus, Grafana, Loki, OpenTelemetry, ELK / OpenSearch, Zabbix, Disaster Recovery (DR & Testes de Restore), RCA & Blameless Postmortems."
  - tracks: ["platform", "sre"]
    text: "**Segurança & Governança (DevSecOps):** IAM Least Privilege, AWS Secrets Manager, Segmentação de Rede (VPC), Resposta a Incidentes & Contenção, FinOps, Keycloak SSO."
  - tracks: ["all"]
    text: "**Engenharia com IA & Agentes:** Gemini Enterprise Agent (coleta e análise semanal automatizada de performance, segurança, FinOps e disponibilidade em contas AWS com relatório de próximos passos), Fluxos Agênticos Estruturados (especificação e revisão automatizada de IaC e plataformas), LiteLLM & AI Proxy (gateway unificado de LLMs, roteamento de modelos e governança de custos/uso)."

experience:
  - company: "Kuberlink"
    location: "São Paulo, Brasil (Remoto)"
    dates: "Abr 2025 – Presente"
    context: "Consultoria Parceira AWS especializada em Soluções Cloud e Modernização de Plataformas Corporativas (múltiplas contas AWS, múltiplos clusters EKS, 35 nós, 15 aplicações, ~5 mil usuários simultâneos)"
    role_platform: "Engenheiro de Plataforma / DevOps"
    role_sre: "Site Reliability Engineer (SRE) / Engenheiro de Plataforma"
    bullets:
      - tracks: ["all"]
        text: "**Elevei** o **Apdex** do principal front-end de cliente de **0,6 para 0,9** e **padronizei imagens Docker e fluxos de entrega**, atuando com o time de desenvolvimento para otimizar performance e confiabilidade em **Kubernetes (EKS), Bitbucket Pipelines e GitHub Actions**."
      - tracks: ["all"]
        text: "**Liderei** a resposta a incidentes durante um **ataque cibernético por vazamento de credenciais** em produção, executando contenção em nível de **IAM e rede** e rotação completa de infraestrutura para **encerrar o ataque em 8 horas** sem perda de continuidade operacional."
      - tracks: ["platform", "sre"]
        text: "**Fortaleci** a postura de segurança e o isolamento de workloads nas **múltiplas contas AWS** dos clientes, **reduzindo a superfície de ataque em produção**, ao aplicar **segmentação de rede em VPC, controles de acesso em EKS, AWS Secrets Manager e IAM Least Privilege via Terraform**."
      - tracks: ["all"]
        text: "**Desenvolvi** um agente corporativo de IA que coleta e analisa semanalmente dados de performance, segurança, FinOps e disponibilidade das contas AWS dos clientes, **entregando relatórios semanais automatizados com próximos passos acionáveis**, utilizando **Gemini Enterprise Agent e AWS**."
      - tracks: ["all"]
        text: "**Implementei** arquitetura redundante multi-AZ com failover automático em ambiente produtivo de cliente, **alcançando 99,95% de disponibilidade e reduzindo os gastos com EC2 em US$ 2.000/mês**, ao adotar **Karpenter**, **Terraform** e serviços **AWS (EKS, ECS, EC2, RDS, Lambda e OpenSearch)**."
      - tracks: ["all"]
        text: "**Reduzi** o **MTTR em 35%** nos ambientes de clientes ao centralizar logs com **Grafana Loki**, executar testes periódicos de **Disaster Recovery (DR/restore)** e conduzir **blameless postmortems** em **AWS multi-account (Organizations, Control Tower, Transit Gateway) e EKS**."
      - tracks: ["platform", "sre"]
        text: "**Acelerei** o diagnóstico de incidentes e a evolução de automações e infraestrutura, **sendo reconhecido pelas equipes de desenvolvimento, segurança e infraestrutura pela agilidade técnica**, ao incorporar **fluxos agênticos estruturados, LiteLLM e AI Proxy** no dia a dia da engenharia."

  - company: "Akross"
    location: "Rio de Janeiro, Brasil (Remoto)"
    dates: "Ago 2023 – Mar 2025"
    context: "Software House fornecendo Plataforma de Entrega de Serviços Digitais para a Claro Telecom (múltiplos clusters EKS, múltiplos clusters ECS, 70 nós, 120 aplicações, ~200 mil usuários simultâneos)"
    role_platform: "Engenheiro de Plataforma / Infraestrutura"
    role_sre: "Site Reliability Engineer (SRE) / Engenheiro de Infraestrutura"
    bullets:
      - tracks: ["all"]
        text: "**Mantive** a confiabilidade e a escalabilidade da plataforma de serviços digitais da Claro Telecom (**~200 mil usuários simultâneos**), **conquistando titularidade técnica dos clusters de missão crítica com zero incidentes severos em eventos de pico**, operando **AWS (EKS, ECS, EC2, VPC) e Linux**."
      - tracks: ["all"]
        text: "**Otimizei** a capacidade computacional e a eficiência financeira dos clusters em produção, **reduzindo os gastos mensais de computação EC2 em 40% (~US$ 8.000/mês de economia)**, utilizando **Karpenter (bin-packing dinâmico) e frotas EC2 Spot**."
      - tracks: ["all"]
        text: "**Desbloqueei** o fluxo de entrega de software e o provisionamento de ambientes de preview em self-service, **reduzindo o lead time de deploy de 2 dias para menos de 30 minutos em mais de 30 microsserviços**, com **Helm Charts reutilizáveis, Docker e ArgoCD (GitOps)**."
      - tracks: ["all"]
        text: "**Conduzi** o planejamento de capacidade, testes de **DR/restore**, **blameless postmortems** e a operação de workloads stateful em Kubernetes (**Loki, Redis e Elasticsearch**), **garantindo absorção elástica de picos de tráfego sem degradação de performance**, utilizando **Kubernetes (EKS), Prometheus, Grafana e OpenTelemetry**."

  - company: "Akross"
    location: "Rio de Janeiro, Brasil (Remoto)"
    dates: "Fev 2022 – Jul 2023"
    context: "Software House atendendo à plataforma de serviços digitais da Claro Telecom"
    role_platform: "Analista de Operações & Automação Cloud"
    role_sre: "Analista de Operações & Automação Cloud"
    bullets:
      - tracks: ["all"]
        text: "**Automatizei** procedimentos operacionais repetitivos de N2 e fluxos em nuvem com equipes multifuncionais, **reduzindo os custos e o esforço operacional recorrente em 25%**, utilizando **Python (Boto3), Bash, Ansible, SQL, Linux e AWS**."
      - tracks: ["all"]
        text: "**Reestruturei** os alertas de monitoramento com contexto enriquecido e diagnóstico automatizado, **permitindo que a equipe de plantão identificasse a causa raiz de imediato e reduzindo o tempo de triagem de incidentes**, utilizando **Zabbix, ELK Stack e Linux**."
      - tracks: ["platform", "sre"]
        text: "**Solucionei** incidentes complexos escalados ao N2 envolvendo regras de aplicação e sustentação de serviços em produção, **destacando-me pela profundidade técnica e conquistando promoção para Engenheiro de Plataforma / Infraestrutura**, operando **AWS, Linux, Kubernetes e Bitbucket Pipelines**."

  - company: "Bom dia Supermercado"
    location: "Natal, Brasil"
    dates: "Abr 2019 – Ago 2021"
    context: ""
    role_platform: "Administrador de Sistemas & Infraestrutura de TI"
    role_sre: "Administrador de Sistemas & Infraestrutura de TI"
    bullets:
      - tracks: ["all"]
        text: "**Garanti** a continuidade operacional de servidores locais, redes e sistemas de PDV de missão crítica, **mantendo 99,9% de disponibilidade e zero downtime não programado em períodos de pico**, administrando **Linux, Windows Server, infraestrutura de rede (DNS/DHCP/VLAN)**."

career_break:
  title: "Pausa Planejada para Transição de Carreira — Engenharia Cloud & DevOps"
  location: "Natal, Brasil"
  dates: "Set 2021 – Jan 2022"
  text: "**Dediquei** período integral à transição de infraestrutura on-premises para Engenharia Cloud e DevOps, **conquistando ingresso na Graduação CST DevOps e contratação imediata para operação cloud AWS na Akross**, por meio de projetos práticos com **AWS, Linux, Docker, Python e Terraform**."

projects:
  - name: "DevOps Preflight MCP"
    url: "https://github.com/lazarovbonifacio/devops-preflight-mcp"
    subtitle: "CLI Determinística de Verificação Kubernetes/Helm & Servidor MCP em Go"
    tracks: ["all"]
    text: "**Desenvolvi** uma ferramenta open-source de verificação determinística de upgrades de cluster, **eliminando quebras de CRDs e falhas por depreciação de APIs em pipelines de CI/CD**, utilizando **Go (Golang), AST Diffing OpenAPI v3, JSON Schema, Helm, EKS e Model Context Protocol (MCP)**."
  - name: "Asus Brazil R&D Program — Instituto Metrópole Digital (IMD/UFRN)"
    url: "https://lazarovbonifacio.com"
    subtitle: "Engenheiro DevOps (Edições 2019 e 2025)"
    tracks: ["all"]
    text: "**Automatizei** ambientes de integração contínua, infraestrutura de testes e entregas de software de P&D como Engenheiro DevOps, **sendo convidado a retornar para a edição de 2025 pelo desempenho técnico na edição de 2019**, utilizando **GitLab CI, Linux, Docker e Git**."
  - name: "Enterprise AWS Blueprint"
    url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"
    subtitle: "Landing Zone AWS Multi-Account, EKS, Organizations & SCPs (OpenTofu/Terragrunt)"
    tracks: ["all"]
    text: "**Arquitetei** um blueprint open-source DRY de AWS Landing Zone com 6 contas, rede hub-and-spoke e EKS Managed Node Groups, **eliminando boilerplate multi-account, aplicando guardrails CIS/IMDSv2/SCP por padrão e suportando simulação local completa em ~5 minutos**, utilizando **OpenTofu, Terragrunt, AWS (Organizations, SCPs, EKS, Transit Gateway, RAM, KMS), Ansible, Trivy e Floci**."
  - name: "Valinor Multi-Cloud Platform"
    url: "https://github.com/lazarovbonifacio/valinor-platform"
    subtitle: "Landing Zone Multi-Cloud & Internal Developer Platform (IDP) com Portal Valinor (Go), Argo CD, Keycloak & OpenTofu"
    tracks: ["platform", "sre"]
    text: "**Arquitetei** landing zones multi-cloud (AWS, GCP, Azure e OCI) integradas a um Platform Hub-and-Spoke em Kubernetes executando Portal Valinor (Go), **automatizando o provisionamento Day-0 com governança unificada, reduzindo desperdícios via expiração automática de ambientes efêmeros em 60 minutos e viabilizando testes E2E locais sem custo em nuvem**, utilizando **OpenTofu, Terragrunt DRY, Kubernetes, Go, Argo CD, Keycloak, Kyverno, Velero, Trivy, Prometheus, Grafana, Loki, k3s e Floci**."

education:
  - degree: "Pós-graduação Lato Sensu em Cibersegurança"
    institution: "Universidade Metropolitana"
    dates: "Jul 2025 – Jun 2026"
  - degree: "Pós-graduação Lato Sensu em Administração de Banco de Dados (DBA)"
    institution: "Universidade Metropolitana"
    dates: "Jan 2026 – Jun 2026"
  - degree: "Graduação CST DevOps"
    institution: "Universidade Metropolitana"
    dates: "Jan 2022 – Dez 2023"

certifications:
  - "**AWS Certified Developer – Associate** — Amazon Web Services (AWS)"
---
