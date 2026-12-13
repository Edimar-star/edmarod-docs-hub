---
title: Arquitectura General de edmarod.com
description: Separación entre capa pública en Cloudflare Edge, plataforma de operación en VPS y los 6 servicios en producción.
sidebar:
  order: 1
---

## Principio de diseño: sin punto único de fallo (SPOF)

El portafolio (`edmarod.com`), el monitor de estado (`status.edmarod.com`) y esta documentación (`docs.edmarod.com`) corren sobre **Cloudflare Pages y Cloudflare Workers** de forma completamente independiente del VPS. Si el servidor entra en mantenimiento o sufre un incidente, la capa pública, la documentación y las alertas en Telegram siguen operando.

```text
INTERNET
   ├──► Cloudflare Edge / Workers / Pages (Sin SPOF, $0/mes)
   │      ├── edmarod.com        (Portafolio Three.js + Modo Clásico + CV ATS)
   │      ├── status.edmarod.com (System Monitor v2 + Cron */5m + Telegram)
   │      └── docs.edmarod.com   (Engineering Docs Hub — Starlight + Workers Assets)
   │
   └──► Cloudflare Edge (WAF / TLS Strict / Rate Limit)
          └──► Cloudflare Tunnel (cloudflared QUIC · 0 puertos públicos en VPS)
                 └──► VPS Ubuntu 26.04 (32 GB RAM / 500 GB SSD)
                        ├── Traefik / Coolify (Admin solo por Tailscale)
                        ├── Aplicaciones activas 24/7 (redes Docker aisladas)
                        │     ├── excel.edmarod.com    (Excel Automation Studio)
                        │     ├── wegotyou.edmarod.com (WeGotYou Marketplace)
                        │     ├── data.edmarod.com     (Geospatial Data & ML Lakehouse)
                        │     └── support.edmarod.com  (Enterprise Support Desk + RBAC)
                        ├── Servicios compartidos (sin puertos expuestos al host)
                        │     ├── PostgreSQL (1 DB y rol aislado por aplicación)
                        │     └── Redis
                        ├── Observabilidad interna (solo Tailscale)
                        │     └── Beszel · Dozzle · Uptime Kuma
                        └── Backups cifrados (Restic -> Cloudflare R2)
```

## Mapa de servicios en producción

| Servicio | Subdominio | Hosting | Stack / Rol |
| --- | --- | --- | --- |
| **Portafolio Interactivo** | `edmarod.com` | Cloudflare Pages | Three.js (2 mundos) + Modo Clásico + CV LaTeX ATS |
| **System Status Monitor** | `status.edmarod.com` | Cloudflare Worker + KV | Telemetría Edge, osciloscopio `/api/ping` (0 KV writes) y alertas Telegram |
| **Engineering Docs Hub** | `docs.edmarod.com` | Cloudflare Workers Assets | Astro 5 + Starlight — ADRs, topología y Build Log vivo |
| **Excel Automation Studio** | `excel.edmarod.com` | VPS (Coolify) | FastAPI + AST seguro (`POST /api/inspect`) + reglas YAML |
| **WeGotYou** | `wegotyou.edmarod.com` / `wegotyou-api.edmarod.com` | Cloudflare Edge + VPS | Expo Web SPAs + Kong 3.7 → Go Orchestrator + Socket.IO + PostgreSQL |
| **Data / ML Lakehouse** | `data.edmarod.com` | VPS (Coolify) | DuckDB + 42 particiones Hive Parquet + scikit-learn (`ROC-AUC 0.9164`) + Esri ArcGIS |
| **Support Desk Platform** | `support.edmarod.com` | VPS (Coolify) | React 18 + TS + Flask + Socket.IO (`gevent`) + PostgreSQL + RBAC `403` |
