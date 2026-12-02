---
title: "ADR-002: Estándar de seguridad para demos públicas y contenedores en Coolify"
description: Reglas obligatorias derivadas del proyecto piloto excel-engine sobre evaluación segura, datos ficticios, GHCR y healthchecks.
sidebar:
  order: 2
---

- **Estado:** Aceptado
- **Fecha:** 2026-12-01
- **Contexto:** Durante la auditoría y despliegue del proyecto piloto (`excel.edmarod.com`), se identificaron riesgos de seguridad en evaluación dinámica de expresiones y requisitos específicos de imágenes Docker para *rolling updates* con Coolify + Cloudflare Tunnel.

## Decisión

Todos los servicios desplegados en el VPS (`excel-engine`, `wegotyou`, `data-platform`, `support-platform`) deben cumplir:

1. **Cero evaluación insegura en entradas de usuario:** queda prohibido usar `eval()`, `exec()` o `pd.eval(..., engine="python")` sobre reglas o parámetros enviados desde demos públicas. Cualquier DSL o expresión debe evaluarse mediante **AST restringido** con lista blanca de operadores y pruebas automatizadas de inyección.
2. **Aislamiento de archivos y datos 100% ficticios:** toda subida temporal se procesa en `TemporaryDirectory` con límite estricto de tamaño y borrado inmediato. Las demos públicas nunca usan datos reales ni credenciales productivas de terceros.
3. **Estándar de imágenes Docker para Coolify:**
   - Repositorios GHCR siempre en minúsculas (`ghcr.io/edimar-star/<app>`) con tags inmutables `sha-<commit>`.
   - Ejecutar el proceso como usuario **no-root** con límites explícitos de CPU y RAM.
   - Incluir **`curl`** (`--no-install-recommends`) en imágenes `-slim` y exponer **`GET /health`** (`HTTP 200`) para habilitar healthchecks y rollbacks automáticos sin downtime en Coolify.
4. **Enrutamiento detrás de Cloudflare Tunnel:** configurar el dominio del recurso en Coolify con prefijo `http://` apuntando a Traefik interno (`coolify-proxy:80`), delegando la terminación HTTPS/TLS Strict a Cloudflare Edge sin abrir puertos `80/443` en el VPS.

## Consecuencias
- **Positivas:** patrón repetible y seguro que acelera el onboarding de los proyectos de Fases 5 y 6 reduciendo errores de despliegue y superficie de ataque.
- **Trade-offs:** las imágenes `-slim` aumentan ~5–10 MB al incluir `curl`, costo despreciable frente a la confiabilidad de los rolling updates y rollbacks verificados.