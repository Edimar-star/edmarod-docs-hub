---
title: "2026-12-07 — Fase 5: Ecosistema WeGotYou completo en producción"
description: Despliegue multi-repo de WeGotYou (Go Monolith, Socket.IO, Kong 3.7, LiteLLM Agent, Admin Hub, Customer App y Provider App) con restore Restic R2 validado.
sidebar:
  order: 3
---

## Resumen de hitos

Con la **Fase 5** completada, el ecosistema completo de **WeGotYou** (arquitectura multi-repo bajo Opción A) opera en producción combinando el **VPS Ubuntu 26.04 (Coolify + Cloudflare Tunnel)** para los servicios de backend y **Cloudflare Workers Static Assets (\$0/mes)** para las 3 aplicaciones web:

| Superficie | URL en vivo | Stack / Runtime |
| --- | --- | --- |
| **Customer App** | `https://wegotyou.edmarod.com` | Expo SDK 54 (Web SPA) · Cloudflare Edge |
| **Provider App** | `https://wegotyou-provider.edmarod.com` | Expo SDK 54 (Web SPA) · Cloudflare Edge |
| **Admin Hub** | `https://wegotyou-admin.edmarod.com` | React 18 + TS + Vite + Recharts · Cloudflare Edge |
| **API & Socket Gateway** | `https://wegotyou-api.edmarod.com` | Kong 3.7 → Go Orchestrator + Socket.IO + Python LiteLLM Agent · VPS |

---

## Paso 5A — Backend modular, Kong inmutable y PostgreSQL aislado

- **Contenedores en producción (`compose/docker-compose.prod.yml`):** `orchestrator_service` (`APP_MODE=monolith`, Go), `socket_api_gateway` (Node.js + Socket.IO + Redis Pub/Sub con autenticación) y `kong` (Kong 3.7 en modo DB-less). Cero puertos publicados al host.
- **Base de datos aislada + Backup/Restore verificado:** se creó el rol dedicado `wegotyou_user` y la base `wegotyou` dentro de `edmarod-postgres` con los 11 scripts SQL (esquema, funciones y seeds ficticios = **58 tablas**). Se ejecutó una prueba real de restauración desde **Cloudflare R2** (`03-test-restore.sh`), confirmando la recuperación íntegra de las 58 tablas.
- **Kong inmutable en GHCR:** en lugar de depender de bind-mounts locales en Coolify, `kong/kong.prod.yml` se hornea en `ghcr.io/edimar-star/wegotyou-kong` y se valida en CI mediante `kong config parse` antes de publicar.

## Paso 5B — Admin Hub (`https://wegotyou-admin.edmarod.com`)

- Se configuró `VITE_BASE_PATH` parametrizable, `.env.production` apuntando a `https://wegotyou-api.edmarod.com` y `wrangler.jsonc` con `not_found_handling: "single-page-application"` y `"previews": {}` en `wegotallofyou/admin-hub` (rama `dev`).
- Desplegado automáticamente en Cloudflare Workers Static Assets con costo **\$0/mes**.

## Paso 5C — Customer App, Provider App, Agente IA y Reset Demo

- **Expo Web SPA (`wegotyou.edmarod.com` y `wegotyou-provider.edmarod.com`):**
  - Se cambió `web.output` de `static` (SSR en Node) a `single` (SPA cliente) en `customer_app` y `provider_app`.
  - Se creó un stub web seguro (`shared/web-mocks/react-native-maps.js`) resuelto en `metro.config.js` para evitar fallos en pantallas con mapas nativos cuando se navegan en escritorio.
  - Se añadió `.npmrc` (`legacy-peer-deps=true`) y workflow CI (`ci-web.yml`) validando ambos exports en cada PR.
- **Agente IA (`agent_service`):**
  - Imagen no-root `ghcr.io/wegotallofyou/wegotyou-agent` con `curl` instalado para healthcheck (ADR-002), FastAPI + LiteLLM + 19 tools conectadas al orquestador y rotación automática de modelos gratuitos en OpenRouter.
  - Expuesto detrás de Kong en `/v1/agent` con **rate-limiting estricto (`10 req/min`, `60 req/hora`)**; `/v1/agent/info` responde `200 OK` incluso sin API key configurada y `/v1/agent/chat` responde `503` controlado si no se ha inyectado credencial.
- **Reset diario de datos demo:** se añadió `scripts/reset-wegotyou-demo.sh` para restaurar de forma idempotente únicamente el schema `public` de `wegotyou` (sin tocar otras bases de `edmarod-postgres`).

---

## Lecciones técnicas registradas en Fase 5

1. **Universal SSL gratuito en Cloudflare = 1er nivel:** el certificado Universal SSL Free cubre `*.edmarod.com` pero **no** subdominios de 2do nivel (`*.*.edmarod.com`). Usar `wegotyou-api`, `wegotyou-admin` y `wegotyou-provider` mantiene la plataforma en **\$0/mes**.
2. **Coolify detrás de Cloudflare Tunnel usa `http://`:** configurar dominios `https://` en Coolify cuando TLS termina en Cloudflare genera bucles `redirect-to-https` y errores `503`. Todos los servicios tras `coolify-proxy:80` deben usar `http://`.
3. **Configuraciones estáticas como artefactos inmutables:** Coolify Docker Compose no copia carpetas arbitrarias del repositorio al directorio de despliegue; hornear `kong.prod.yml` en una imagen GHCR elimina por completo errores de bind-mount (`Is a directory`) y garantiza despliegues deterministas.

## Siguiente paso
- Iniciar **Fase 6** con los dos proyectos restantes: **Data / ML Platform** (`data.edmarod.com`) y **WhatsApp / Support Platform** (`support.edmarod.com`), antes del pase unificado de **Design v2**.
