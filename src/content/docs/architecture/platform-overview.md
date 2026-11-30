---
title: Arquitectura General de edmarod.com
description: Separación entre capa pública en Cloudflare Edge, plataforma de operación en VPS y los 6 proyectos principales.
sidebar:
  order: 1
---

## Principio de diseño: sin punto único de fallo (SPOF)

El portafolio (`edmarod.com`), la página de estado (`status.edmarod.com`) y esta documentación (`docs.edmarod.com`) viven en **Cloudflare Pages y Workers**, completamente independientes del VPS. Si el servidor entra en mantenimiento o sufre un incidente, la capa pública y las alertas siguen operando.

```text
INTERNET
   ├──► Cloudflare Pages / Workers (Sin SPOF, $0/mes)
   │      ├── edmarod.com        (Portafolio)
   │      ├── status.edmarod.com (Monitor externo + Telegram)
   │      └── docs.edmarod.com   (Engineering Docs Hub)
   │
   └──► Cloudflare Edge (WAF / TLS Strict / Rate Limit)
          └──► Cloudflare Tunnel (0 puertos públicos en VPS)
                 └──► VPS Ubuntu 26.04 (32 GB RAM / 500 GB SSD)
                        ├── Traefik / Coolify (Admin solo Tailscale)
                        ├── Proyectos activos 24/7 (redes aisladas)
                        │     ├── excel.edmarod.com    (Piloto)
                        │     ├── wegotyou.edmarod.com
                        │     ├── data.edmarod.com
                        │     └── support.edmarod.com
                        ├── Servicios compartidos (sin puertos al host)
                        │     ├── PostgreSQL (1 DB y usuario por app)
                        │     └── Redis
                        ├── Observabilidad interna (solo Tailscale)
                        │     └── Beszel · Dozzle · Uptime Kuma
                        └── Backups cifrados (Restic -> Cloudflare R2)
```

## Mapa de proyectos

| Proyecto | Subdominio | Hosting |
|---|---|---|
| WeGotYou | `wegotyou.edmarod.com` | VPS (Coolify) |
| Engineering Platform | `platform.edmarod.com` (docs) | VPS / Cloudflare |
| Data / ML Platform | `data.edmarod.com` | VPS (Coolify) |
| Excel Automation Engine *(Piloto)* | `excel.edmarod.com` | VPS (Coolify) |
| WhatsApp / Support Platform | `support.edmarod.com` | VPS (Coolify) |
| Engineering Docs Hub | `docs.edmarod.com` | Cloudflare Pages |