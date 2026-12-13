---
title: "2026-12-08 — Fase 6: Data/ML Platform y WhatsApp Support Platform en vivo"
description: Despliegue en producción de data.edmarod.com (DuckDB + Hive Parquet + ML) y support.edmarod.com (React + TS + Flask + SQLAlchemy + PostgreSQL + Socket.IO).
sidebar:
  order: 4
---

## Resumen de hitos

Con la **Fase 6** completada, todos los proyectos principales de aplicaciones del ecosistema **`edmarod.com`** están desplegados y verificados en vivo en el VPS (detrás de **Cloudflare Tunnel**, 0 puertos públicos abiertos) y monitoreados desde **`https://status.edmarod.com`**:

| Proyecto | URL en vivo | Stack principal |
| --- | --- | --- |
| **Data / ML Platform** | `https://data.edmarod.com` | Python 3.12 · DuckDB · Hive Parquet (SSD) · scikit-learn · FastAPI · Leaflet · Chart.js |
| **WhatsApp / Support Platform** | `https://support.edmarod.com` | Multi-stage Node 22 → Python 3.12 · React 18 + TS · Flask · SQLAlchemy 2 · PostgreSQL · Socket.IO (gevent) |

---

## Proyecto 1 — Data / ML Platform (`https://data.edmarod.com`)

- **ETL Medallion reproducible:** genera y particiona **106,092 observaciones** diarias geoespaciales (2020–2026) en **42 particiones Hive Parquet** (`year=YYYY/region=XXXX`) persistidas en el volumen SSD `/data`, más una réplica materializada `analytics.duckdb` para el explorador SQL público.
- **Modelo ML en producción (`WildfireRisk-HGB-v1`):** `HistGradientBoostingClassifier` entrenado con split temporal estricto (train 2020–2024, holdout 2025–2026) logrando **`ROC-AUC = 0.9164`**, inferencia en vivo en ~20 ms con atribución contrafactual de factores y carga opcional de clima actual desde **Open-Meteo**.
- **Seguridad del Explorador SQL (`POST /api/v1/sql`):** doble capa de protección — validación sintáctica estricta (`SELECT`/`WITH` sin comentarios ni múltiples sentencias) más conexión DuckDB `read_only=True` con `enable_external_access = false` y `lock_configuration = true`, validada contra 12 vectores de ataque en `pytest`.

## Proyecto 2 — WhatsApp / Support Platform (`https://support.edmarod.com`)

- **Arquitectura multi-stage mismo origen:** un único contenedor compila el frontend React 18 + TypeScript en Node 22 y lo sirve junto a Flask + Flask-SocketIO (`gunicorn -k geventwebsocket.gunicorn.workers.GeventWebSocketWorker`) bajo `https://support.edmarod.com`, eliminando fricción de CORS y estabilizando WebSockets a través de Cloudflare Tunnel + Traefik.
- **Pipeline real de Webhooks WhatsApp Cloud API:** verificación `hub.challenge`, validación criptográfica `X-Hub-Signature-256` (HMAC-SHA256), deduplicación idempotente por `external_message_id` (`wamid`) y auto-triage de prioridad/etiquetas.
- **Base de datos aislada + Simulador integrado:** rol `support_user` y base `support_platform` aislados en `edmarod-postgres` (cubiertos por los backups cifrados Restic a R2). La UI incluye un mini-teléfono cliente que dispara payloads Meta firmados con HMAC y un botón para demostrar la deduplicación de webhooks en vivo en el **Webhook Inspector**.

---

## Lecciones técnicas registradas en Fase 6

1. **Assets estáticos en ruedas Python (`setuptools`):** `pip install -e .` en tests locales encuentra `src/.../web/index.html`, pero `pip install .` en Docker omite archivos no-`.py` si falta `[tool.setuptools.package-data]`. Añadir una aserción `assert (WEB_DIR / 'index.html').exists()` en el `Dockerfile` evita regresiones silenciosas.
2. **Cold-start ETL/ML y Start Period en Coolify:** el primer arranque poblando `/data` (Parquet + entrenamiento ML bajo límite de 1 CPU) tarda ~65s; configurar `Start Period = 90s` en Coolify evita falsos rollbacks, mientras que los reinicios posteriores arrancan en <2s desde el volumen persistente.
3. **WebSockets en Python 3.12:** `gevent` + `gevent-websocket` + Gunicorn funciona limpiamente en Python 3.12 (evitando incompatibilidades de `eventlet`), y registrar los handlers de Socket.IO explícitamente en `create_app()` mantiene la suite `pytest` aislada entre fixtures.

## Siguiente paso
- **Fase 7:** rediseño proyecto por proyecto con identidad visual propia por dominio, portafolio 3D Three.js + CV ATS, telemetría `/api/ping` sin gasto de KV, mapas Esri sin API key y control de acceso RBAC en servidor. Ver [Build Log — Fase 7](/build-log/2026-12-13-fase-7-rediseno-y-rbac/).
