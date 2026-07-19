# OmniDesk Customer Support SaaS Platform

An enterprise-grade Customer Support Desk platform engineered using **Next.js 14 with App Router, TypeScript, Tailwind CSS, and Prisma ORM + PostgreSQL**.

## Features

- **Dynamic Queues**: Manage unassigned, assigned, and company-wide ticket workflows efficiently.
- **Secure Authentication**: Built-in session token rotation tracking matching robust role guidelines (`CUSTOMER`, `AGENT`, `ADMIN`).
- **Response Macros & Automation**: Speed up support interactions using predefined responses and automations.
- **Corporate SLAs**: Configure targets dynamically mapping response boundaries per organization.
- **Comprehensive Knowledge Base**: Live publishing workflows for troubleshooting logs.
- **CSV Data Exporter**: Compliant system logs auditing for operations teams.

## Getting Started

### 1. Provision Services
Spin up local Redis and Postgres instances utilizing docker-compose:
