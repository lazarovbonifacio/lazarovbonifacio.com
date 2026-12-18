---
title: "Resume"
layout: "resume"
translationKey: "resume"
slug: "resume"
aliases:
  - "/resume-cv/"
description: "Harvard-model ATS Resume of Lazaro Bonifacio — Platform, Cloud, DevOps & SRE Engineer."

profile:
  name: "Lazaro Bonifacio"
  location: "Natal, Brazil (Remote — Global)"
  phone: "+55 84 98813-5261"
  email: "contact@lazarovbonifacio.com"
  linkedin: "linkedin.com/in/lazarovbonifacio"
  github: "github.com/lazarovbonifacio"
  website: "lazarovbonifacio.com"

tracks:
  platform:
    headline: "Platform Engineer | AWS • Kubernetes (EKS/ECS) • Terraform • GitOps (ArgoCD) • Python & Go"
    summary: "Platform Engineer with 7+ years of experience across IT Systems & Infrastructure, including nearly 5 years dedicated to Platform Engineering, Kubernetes (EKS/ECS), and AWS Cloud Infrastructure. Proven track record operating high-scale environments (up to 200k concurrent users and 120 apps), multi-account AWS architectures (Organizations, Control Tower, Transit Gateway), automation with Terraform, Python, and Ansible, and FinOps optimization (40% EC2 cost reduction via Karpenter/Spot and slashing deployment lead time from 2 days to under 30 minutes with ArgoCD and Helm). In open-source projects, builds Go platform CLIs and Internal Developer Platforms (IDPs) using Go, Terragrunt, and OpenTofu."
  sre:
    headline: "Site Reliability Engineer (SRE) | Kubernetes (EKS) • AWS • Observability (Prometheus, Grafana, OTel, Loki) • Terraform • Python"
    summary: "Site Reliability Engineer (SRE) with 7+ years of experience in IT Systems & Infrastructure, including nearly 5 years dedicated to SRE, Platform Engineering, Kubernetes (EKS), and AWS. Proven track record in capacity planning, observability (Prometheus, Grafana, Loki, OpenTelemetry, ELK, Zabbix), incident response, Disaster Recovery (DR/restore) testing, and leading blameless postmortems — cutting MTTR by 35% at Kuberlink, sustaining 99.95% availability, and reducing EC2 compute spend by 40% (~$8k/month) via Karpenter and Spot fleets at Akross. Hands-on expertise in eliminating operational toil with Python (Boto3), Bash, Ansible, Terraform, and GitOps (ArgoCD), alongside open-source CLI tooling in Go."

skills:
  - tracks: ["all"]
    text: "**Cloud & Networking:** AWS (Organizations, Control Tower, EKS, ECS, EC2, VPC, Transit Gateway, IAM, S3, RDS, Lambda, OpenSearch, Secrets Manager), OCI, Linux, Networking (DNS, TLS, CIDR, Load Balancing)."
  - tracks: ["all"]
    text: "**Kubernetes, Containers & Stateful:** Kubernetes (EKS — Scheduling, Upgrades, Stateful Workloads with Redis, Loki, and Elasticsearch), Karpenter, ECS, Helm (Reusable Charts), ArgoCD (Declarative GitOps), Docker, Backstage & KEDA."
  - tracks: ["all"]
    text: "**Infrastructure as Code (IaC):** Terraform (Reusable Modules, State Management), Ansible; Terragrunt & OpenTofu."
  - tracks: ["all"]
    text: "**CI/CD & Automation:** GitHub Actions, Bitbucket Pipelines, ArgoCD, GitLab CI, Python (Cloud Automation, Boto3), Bash, SQL, Go (Open-Source CLIs, AST Diffing, MCP Servers)."
  - tracks: ["all"]
    text: "**Observability & SRE:** Prometheus, Grafana, Loki, OpenTelemetry, ELK / OpenSearch, Zabbix, Disaster Recovery (DR & Restore Testing), RCA & Blameless Postmortems."
  - tracks: ["platform", "sre"]
    text: "**Security & Governance (DevSecOps):** IAM Least Privilege, AWS Secrets Manager, VPC Network Segmentation, Security Incident Response & Containment, Cloud FinOps, Keycloak SSO."
  - tracks: ["all"]
    text: "**AI Engineering & Agents:** Gemini Enterprise Agent (automated weekly AWS multi-account analysis across performance, security, FinOps, and availability delivering actionable next-steps reports), Structured Agentic Workflows (spec-driven automation for platform and IaC engineering), LiteLLM & AI Proxy (unified LLM gateway, model routing, and usage/cost governance)."

experience:
  - company: "Kuberlink"
    location: "São Paulo, Brazil (Remote)"
    dates: "Apr 2025 – Present"
    context: "AWS Partner Consultancy specializing in Cloud Solutions and Enterprise Platform Modernization (multiple AWS accounts, multiple EKS clusters, 35 nodes, 15 apps, ~5k concurrent users)"
    role_platform: "Platform / DevOps Engineer"
    role_sre: "Site Reliability / Platform Engineer"
    bullets:
      - tracks: ["all"]
        text: "**Improved** the **Apdex** score of a client's main platform front-end from **0.6 to 0.9** and **standardized Docker images and CI/CD workflows**, partnering with developers to optimize delivery reliability across **Kubernetes (EKS), Bitbucket Pipelines, and GitHub Actions**."
      - tracks: ["all"]
        text: "**Led** incident response during a **production credential-leak cyberattack**, executing **IAM and network-level containment** and full infrastructure credential rotation to **halt the attack within 8 hours** while preserving operational continuity."
      - tracks: ["platform", "sre"]
        text: "**Strengthened** security posture and workload isolation across **multiple client AWS accounts**, **reducing the production attack surface**, by enforcing **VPC network segmentation, EKS access controls, AWS Secrets Manager, and least-privilege IAM via Terraform**."
      - tracks: ["all"]
        text: "**Built** an enterprise AI agent that collects and analyzes weekly performance, security, FinOps, and availability data across client AWS accounts, **delivering automated weekly reports with actionable next steps**, using **Gemini Enterprise Agent and AWS**."
      - tracks: ["all"]
        text: "**Implemented** a redundant multi-AZ architecture with automated failover in a client production environment, **achieving 99.95% availability while cutting EC2 spend by $2,000/month**, using **Karpenter**, **Terraform**, and **AWS (EKS, ECS, EC2, RDS, Lambda, and OpenSearch)**."
      - tracks: ["all"]
        text: "**Cut** **MTTR by 35%** across client environments by centralizing log telemetry with **Grafana Loki**, executing regular **Disaster Recovery (DR) and restore drills**, and leading **blameless postmortems** across **multi-account AWS (Organizations, Control Tower, Transit Gateway) and EKS**."
      - tracks: ["platform", "sre"]
        text: "**Accelerated** incident troubleshooting and infrastructure automation delivery, **earning recognition across development, security, and infrastructure teams for technical agility**, by integrating **structured agentic AI workflows, LiteLLM, and AI Proxy** into daily engineering operations."

  - company: "Akross"
    location: "Rio de Janeiro, Brazil (Remote)"
    dates: "Aug 2023 – Mar 2025"
    context: "Software House delivering Claro Telecom's high-traffic Digital Service Delivery Platform (multiple EKS clusters, multiple ECS clusters, 70 nodes, 120 apps, ~200k concurrent users)"
    role_platform: "Platform / Infrastructure Engineer"
    role_sre: "Site Reliability / Infrastructure Engineer"
    bullets:
      - tracks: ["all"]
        text: "**Owned** reliability and scaling for Claro Telecom's digital service delivery platform (**~200k concurrent users**), **earning full technical ownership of mission-critical clusters with zero severity-1 outages during peak events**, operating **AWS (EKS, ECS, EC2, VPC) and Linux**."
      - tracks: ["all"]
        text: "**Optimized** cluster compute capacity and cloud financial efficiency in production, **reducing monthly AWS EC2 spend by 40% (~$8,000/month savings)**, utilizing **Karpenter dynamic bin-packing and EC2 Spot fleets**."
      - tracks: ["all"]
        text: "**Unlocked** developer delivery velocity and self-service preview environments, **slashing deployment lead time from 2 days to under 30 minutes across 30+ microservices**, using **reusable Helm charts, Docker, and ArgoCD (GitOps)**."
      - tracks: ["all"]
        text: "**Led** capacity planning, **DR/restore drills**, **blameless postmortems**, and stateful Kubernetes operations (**Loki, Redis, and Elasticsearch**), **ensuring elastic traffic absorption during peak demand without performance degradation**, using **Kubernetes (EKS), Prometheus, Grafana, and OpenTelemetry**."

  - company: "Akross"
    location: "Rio de Janeiro, Brazil (Remote)"
    dates: "Feb 2022 – Jul 2023"
    context: "Software House serving Claro Telecom's digital service platform"
    role_platform: "Cloud Operations & Automation Analyst"
    role_sre: "Cloud Operations & Automation Analyst"
    bullets:
      - tracks: ["all"]
        text: "**Automated** repetitive L2 operational procedures and cloud workflows alongside cross-functional teams, **reducing operational costs and recurring manual toil by 25%**, using **Python (Boto3), Bash, Ansible, SQL, Linux, and AWS**."
      - tracks: ["all"]
        text: "**Restructured** monitoring alerts with enriched context and pre-triaged diagnostics, **enabling on-call engineers to pinpoint root causes immediately and cutting incident triage time**, using **Zabbix, the ELK Stack, and Linux**."
      - tracks: ["platform", "sre"]
        text: "**Resolved** complex escalated L2 incidents spanning application logic and production infrastructure, **standing out for technical depth and earning a promotion to Platform / Infrastructure Engineer**, operating **AWS, Linux, Kubernetes, and Bitbucket Pipelines**."

  - company: "Bom dia Supermercado"
    location: "Natal, Brazil"
    dates: "Apr 2019 – Aug 2021"
    context: ""
    role_platform: "IT Infrastructure & Systems Administrator"
    role_sre: "IT Infrastructure & Systems Administrator"
    bullets:
      - tracks: ["all"]
        text: "**Guaranteed** operational continuity for on-premises servers, networking, and mission-critical retail POS systems, **maintaining 99.9% uptime and zero unscheduled register downtime during peak seasons**, administering **Linux, Windows Server, network infrastructure (DNS/DHCP/VLAN)**."

career_break:
  title: "Career Transition Break — Cloud & DevOps Engineering"
  location: "Natal, Brazil"
  dates: "Sep 2021 – Jan 2022"
  text: "**Completed** a focused full-time transition from on-premises IT infrastructure to Cloud & DevOps Engineering, **securing admission to an Associate Degree in DevOps and an immediate AWS Cloud role at Akross**, through hands-on labs with **AWS, Linux, Docker, Python, and Terraform**."

projects:
  - name: "DevOps Preflight MCP"
    url: "https://github.com/lazarovbonifacio/devops-preflight-mcp"
    subtitle: "Deterministic Kubernetes & Helm Verification CLI & MCP Server in Go"
    tracks: ["all"]
    text: "**Engineered** an open-source deterministic cluster upgrade verification tool, **preventing breaking CRD and API deprecation failures in CI/CD pipelines**, using **Go (Golang), OpenAPI v3 AST diffing, JSON Schema, Helm, EKS, and Model Context Protocol (MCP)**."
  - name: "Asus Brazil R&D Program — Instituto Metrópole Digital (IMD/UFRN)"
    url: "https://lazarovbonifacio.com"
    subtitle: "DevOps Engineer (2019 and 2025 Editions)"
    tracks: ["all"]
    text: "**Automated** continuous integration environments, test infrastructure, and R&D software delivery as DevOps Engineer, **earning a re-invitation to the 2025 cohort following strong technical performance in 2019**, using **GitLab CI, Linux, Docker, and Git**."
  - name: "Enterprise AWS Blueprint"
    url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"
    subtitle: "Multi-Account AWS Landing Zone, EKS, Organizations & SCPs (OpenTofu/Terragrunt)"
    tracks: ["all"]
    text: "**Architected** an open-source, DRY 6-account AWS Landing Zone blueprint with hub-and-spoke networking and EKS Managed Node Groups, **eliminating multi-account IaC boilerplate, enforcing CIS/IMDSv2/SCP guardrails by default, and supporting full local simulation in ~5 minutes**, using **OpenTofu, Terragrunt, AWS (Organizations, SCPs, EKS, Transit Gateway, RAM, KMS), Ansible, Trivy, and Floci**."
  - name: "Valinor Multi-Cloud Platform"
    url: "https://github.com/lazarovbonifacio/valinor-platform"
    subtitle: "Multi-Cloud Landing Zone & Internal Developer Platform (IDP) with Valinor Portal (Go), Argo CD, Keycloak & OpenTofu"
    tracks: ["platform", "sre"]
    text: "**Architected** multi-cloud landing zones (AWS, GCP, Azure, and OCI) integrated into a Hub-and-Spoke Kubernetes Platform Hub running the Valinor Portal (Go), **automating Day-0 provisioning with unified governance, cutting waste via strict 60-minute ephemeral environment expiration, and enabling zero-cloud-cost local E2E validation**, using **OpenTofu, DRY Terragrunt, Kubernetes, Go, Argo CD, Keycloak, Kyverno, Velero, Trivy, Prometheus, Grafana, Loki, k3s, and Floci**."

education:
  - degree: "Postgraduate Specialization in Cybersecurity"
    institution: "Metropolitana University"
    dates: "Jul 2025 – Jun 2026"
  - degree: "Postgraduate Specialization in Database Administration (DBA)"
    institution: "Metropolitana University"
    dates: "Jan 2026 – Jun 2026"
  - degree: "Associate Degree in DevOps"
    institution: "Metropolitana University"
    dates: "Jan 2022 – Dec 2023"

certifications:
  - "**AWS Certified Developer – Associate** — Amazon Web Services (AWS)"
---
