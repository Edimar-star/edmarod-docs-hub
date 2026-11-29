# 2026-11-29 — Inicio del ecosistema `edmarod.com`

## Qué se hizo
- Definición del Plan de Infraestructura v2.2 adaptado al VPS de 32 GB RAM / 500 GB SSD.
- Creación de la estructura multi-repo en `C:\dev\edmarod` con repositorios Git independientes.
- Adopción del estándar obligatorio de ramas, Pull Requests y commits atómicos.
- Separación de la capa pública (`edmarod.com`, `status.edmarod.com`, `docs.edmarod.com`) en Cloudflare Pages/Workers para eliminar puntos únicos de fallo.

## Siguiente paso
- Ejecutar Fase 0–1 (Cloudflare DNS/R2 + hardening inicial del VPS + Tailscale).
