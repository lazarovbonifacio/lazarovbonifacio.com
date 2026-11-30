---
title: "Resume"
layout: "resume"
translationKey: "resume"
slug: "resume"
aliases:
  - "/resume-cv/"
description: "Harvard-model ATS Resume of Lazaro Bonifacio — Senior Platform, Cloud, DevOps & SRE Engineer."

profile:
  name: "Lazaro Bonifacio"
  location: "Natal, Brazil (Remote — US / Global)"
  phone: "+55 84 98813-5261"
  email: "contact@lazarovbonifacio.com"
  linkedin: "linkedin.com/in/lazarovbonifacio"
  github: "github.com/lazarovbonifacio"
  website: "lazarovbonifacio.com"

tracks:
  platform:
    headline: "Senior Platform Engineer | AWS • Kubernetes (EKS) • Terraform/Terragrunt • GitOps (ArgoCD) • Go & Python"
    summary: "Senior Platform Engineer with 6+ years of experience across IT Systems & Infrastructure, including 4+ years dedicated to Platform Engineering, Kubernetes, and AWS Cloud Infrastructure. Proven track record of building GitOps-driven Internal Developer Platforms (Backstage, ArgoCD, reusable Helm charts), architecting multi-account AWS landing zones (Terraform, Terragrunt, OpenTofu), authoring custom platform tooling in Go and Python, and driving FinOps efficiency (cutting EC2 compute costs by 32% via Karpenter/Spot and slashing deployment lead times from 2 days to under 30 minutes)."
  sre:
    headline: "Senior Site Reliability Engineer (SRE) | Kubernetes • AWS • Observability (LGTM/OTel) • Go • Terraform"
    summary: "Senior Site Reliability Engineer (SRE) with 6+ years of experience across IT Systems & Infrastructure, including 4+ years dedicated to SRE, Platform Engineering, Kubernetes (EKS), and AWS. Proven track record in capacity planning, full-stack observability (Prometheus, Grafana, LGTM Stack, OpenTelemetry, ELK, Zabbix), and leading on-call incident response and blameless postmortems — cutting recurring pipeline failures by 40%, MTTR by 35%, and EC2 compute spend by 32% via Karpenter and Spot fleets. Deep hands-on expertise in eliminating operational toil with Go, Python, Terraform/Terragrunt, and GitOps (ArgoCD)."

skills:
  - tracks: ["all"]
    text: "**Cloud & Networking:** AWS (Organizations, Control Tower, EKS, EC2, VPC, Transit Gateway, IAM, S3, RDS, Lambda, OpenSearch), OCI, Linux, Networking (DNS, TLS, CIDR, Load Balancing)."
  - tracks: ["all"]
    text: "**Kubernetes & Orchestration:** Kubernetes (EKS, GKE — Scheduling, Upgrades, Multi-Tenancy), Karpenter, Helm (Reusable Charts), ArgoCD (Declarative GitOps), Docker, ECS, Backstage (IDP)."
  - tracks: ["all"]
    text: "**Infrastructure as Code (IaC):** Terraform (Reusable Modules, State Management), Terragrunt (DRY Multi-Account Patterns), OpenTofu, Ansible."
  - tracks: ["all"]
    text: "**CI/CD & Automation:** GitHub Actions, GitLab CI, Bitbucket Pipelines, ArgoCD, Go (Platform CLIs, AST Diffing, MCP Servers), Python (Cloud Automation, Boto3), Bash, SQL."
  - tracks: ["all"]
    text: "**Observability & SRE:** Prometheus, Grafana, LGTM Stack (Loki, Tempo, Mimir), OpenTelemetry, ELK / OpenSearch, Zabbix, Incident Response, RCA & Blameless Postmortems."
  - tracks: ["platform", "sre"]
    text: "**Security & Governance (DevSecOps):** IAM Least Privilege, AWS Secrets Manager, CIS Benchmarks, Automated Drift Detection, Pipeline Security Guardrails, Cloud FinOps."

experience:
  - company: "Kuberlink"
    location: "São Paulo, Brazil (Remote)"
    dates: "Apr 2025 – Present"
    context: "AWS/GCP Partner specializing in Cloud Solutions and Enterprise Platform Modernization"
    role_platform: "Senior Platform / DevOps Engineer"
    role_sre: "Senior Site Reliability / Platform Engineer"
    bullets:
      - tracks: ["all"]
        text: "**Standardized** enterprise cloud provisioning and multi-account governance, **achieving 100% CIS compliance and reproducible environment bootstrapping across 10+ cloud accounts**, using **AWS (Organizations, EKS, EC2, S3, IAM, RDS, VPC), Terraform, Terragrunt, and OpenTofu**."
      - tracks: ["all"]
        text: "**Accelerated** continuous production release cadences, **sustaining 99.9% delivery platform availability**, through declarative pipelines built with **GitHub Actions, GitLab CI, Bitbucket Pipelines, Helm, and ArgoCD (GitOps)**."
      - tracks: ["all"]
        text: "**Eliminated** diagnostic bottlenecks and breaking production changes, **reducing recurring pipeline failures by 40% and cutting MTTR by 35%**, by leading on-call incident response, RCAs, blameless postmortems, and building deterministic preflight checks in **Go, Python, Prometheus, and the LGTM Stack**."
      - tracks: ["platform", "sre"]
        text: "**Strengthened** security posture and workload isolation across client cloud environments, **reducing the production attack surface**, by enforcing **VPC network segmentation, EKS access controls, AWS Secrets Manager, and least-privilege IAM via Terraform**."
      - tracks: ["platform", "sre"]
        text: "**Accelerated** engineering pain-point resolution and internal platform tooling evolution, **earning recognition across development, security, and infrastructure teams for technical agility and quality**, by collaborating closely across squads and incorporating **AI tools into daily workflows for troubleshooting, automation authoring, and infrastructure evolution**."

  - company: "Akross"
    location: "Rio de Janeiro, Brazil (Remote)"
    dates: "Aug 2023 – Mar 2025"
    context: "Software House providing high-traffic Service Delivery Platform solutions for Claro Telecom"
    role_platform: "Platform / Infrastructure Engineer"
    role_sre: "Site Reliability / Infrastructure Engineer"
    bullets:
      - tracks: ["all"]
        text: "**Sustained** high-availability operations for Claro Telecom's high-traffic digital service delivery platform, **earning full technical ownership of mission-critical clusters with zero severity-1 outages during peak events**, operating **AWS (EKS, EC2, VPC) and Linux**."
      - tracks: ["all"]
        text: "**Optimized** cluster compute capacity and cloud financial efficiency in production, **reducing monthly AWS EC2 spend by 32% (~$35,000/month savings)**, utilizing **Karpenter dynamic bin-packing and EC2 Spot fleets**."
      - tracks: ["all"]
        text: "**Unlocked** developer delivery velocity and self-service preview environments, **slashing deployment lead time from 2 days to under 30 minutes across 30+ microservices**, using **reusable Helm charts, Docker, and ArgoCD (GitOps)**."
      - tracks: ["all"]
        text: "**Led** capacity planning, resource scaling, and modernization of shared platform components, **ensuring operational stability and elastic traffic absorption during peak demand without performance degradation**, using **Kubernetes (EKS), AWS, Helm, and telemetry in Prometheus/Grafana**."

  - company: "Akross"
    location: "Rio de Janeiro, Brazil (Remote)"
    dates: "Feb 2022 – Jul 2023"
    context: "Software House serving Claro Telecom's digital service platform"
    role_platform: "Cloud Operations & Automation Analyst"
    role_sre: "Cloud Operations & Automation Analyst"
    bullets:
      - tracks: ["all"]
        text: "**Automated** repetitive L2 operational procedures and cloud workflows alongside cross-functional teams, **reducing operational costs and recurring manual toil by 15%**, using **Python, Bash, Linux, and AWS**."
      - tracks: ["all"]
        text: "**Restructured** monitoring alerts with enriched context and actionable pre-digested diagnostics, **enabling on-call engineers to immediately pinpoint issues and cutting incident triage time**, using **Zabbix, the ELK Stack, and Linux**."
      - tracks: ["platform", "sre"]
        text: "**Resolved** complex escalated L2 incidents spanning business logic and production service reliability, **standing out for technical depth and earning a direct promotion to Infrastructure Analyst**, operating **AWS, Linux, Kubernetes, and Bitbucket Pipelines**."

  - company: "Bom dia Supermercado"
    location: "Natal, Brazil"
    dates: "Apr 2019 – Aug 2021"
    context: ""
    role_platform: "IT Systems & Infrastructure Specialist"
    role_sre: "IT Systems & Infrastructure Specialist"
    bullets:
      - tracks: ["all"]
        text: "**Guaranteed** operational continuity for on-premises servers, networking, and mission-critical retail POS systems, **maintaining 99.9% uptime and zero unscheduled register downtime during peak seasons**, administering **Linux, Windows Server, network infrastructure (DNS/DHCP/VLAN), and backup routines**."

career_break:
  title: "Planned Career Break — Cloud & DevOps Engineering Transition"
  location: "Natal, Brazil"
  dates: "Sep 2021 – Jan 2022"
  text: "**Dedicated** a full-time sabbatical to transition from on-premises IT infrastructure to Cloud & DevOps Engineering, **achieving admission into the DevOps Engineering degree and securing an immediate AWS Cloud role at Akross**, through intensive hands-on labs with **AWS, Linux, Docker, Python, and Terraform**."

projects:
  - name: "Enterprise AWS Blueprint"
    url: "https://github.com/lazarovbonifacio/enterprise-aws-blueprint"
    subtitle: "Modular Multi-Account AWS Architecture (Terraform/Terragrunt), EKS, Karpenter, KEDA & Security Guardrails"
    tracks: ["all"]
    text: "**Architected** a production-ready multi-account AWS landing zone, **cutting idle compute capacity by up to 40%**, using **AWS (Organizations, EKS, EC2, VPC, IAM, S3, RDS), modular Terraform/Terragrunt DRY patterns, Karpenter, and KEDA**."
  - name: "DevOps Preflight MCP"
    url: "https://github.com/lazarovbonifacio/devops-prefight-mcp"
    subtitle: "Deterministic Kubernetes & Helm Verification CLI & MCP Server in Go"
    tracks: ["all"]
    text: "**Engineered** a deterministic cluster upgrade verification tool, **eliminating breaking CRD and API deprecation failures inside CI/CD pipelines**, using **Go (Golang), OpenAPI v3 AST diffing, JSON Schema, Helm, EKS, and Model Context Protocol (MCP)**."
  - name: "Valinor Multi-Cloud Platform"
    url: "https://github.com/lazarovbonifacio/valinor-infra"
    subtitle: "Multi-Cloud Internal Developer Platform (IDP) with ArgoCD, Backstage, Keycloak SSO & OpenTofu"
    tracks: ["platform", "sre"]
    text: "**Built** a centralized Platform Hub and Day-0 multi-cloud landing zone, **reducing new microservice onboarding and scaffolding time by 80%**, using **OpenTofu, Terragrunt, ArgoCD, Backstage IDP, and Keycloak SSO**."

education:
  - degree: "Postgraduate Specialization in Cybersecurity"
    institution: "Metropolitana University"
    dates: "Jul 2025 – Jun 2026"
  - degree: "Postgraduate Specialization in Database Administration (DBA)"
    institution: "Metropolitana University"
    dates: "Jan 2026 – Jun 2026"
  - degree: "Higher Education Degree in DevOps Engineering"
    institution: "Metropolitana University"
    dates: "Jan 2022 – Dec 2023"

certifications:
  - "**AWS Certified Developer – Associate** — Amazon Web Services (AWS)"
---
