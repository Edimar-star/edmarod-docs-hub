---
title: "ADR-003: Identidad por Dominio, Telemetría Cero-Costo y RBAC en Servidor"
description: Estándares de diseño independiente por aplicación, límites de Cloudflare Free Tier, proveedores de mapas sin clave y validación RBAC en backend para demos públicas.
sidebar:
  order: 3
---

- **Estado:** Aceptado
- **Fecha:** 2026-12-13

## Contexto

Tras desplegar los 6 servicios principales del ecosistema `edmarod.com` (Fases 0–6), se identificaron tres problemas recurrentes al compartir un mismo cascarón visual y depender de servicios externos en demos públicas:

1. **Pérdida de identidad por producto:** usar la misma paleta y barras de navegación cruzada (`Portfolio · Docs · Excel · Data · Support`) en todas las apps hacía que cada herramienta pareciera una subpágina genérica en lugar de un producto especializado.
2. **Riesgos de cuotas y terceros en capa gratuita:** refrescar métricas en tiempo real podía saturar el límite de escrituras diarias de Cloudflare KV, y proveedores de mapas como CARTO empezaron a exigir API key en tiles antes públicos.
3. **Seguridad aparente en demos con roles:** ocultar botones en frontend para un rol sin permisos no impide peticiones directas (`curl`/`fetch`) o falsificación de cabeceras contra la API.

## Decisión

1. **Identidad visual y navegación autónoma por servicio:**
   - Cada aplicación define su propia paleta acorde a su dominio (Light por defecto + Dark Mode equilibrado), favicon SVG propio, amplio espaciado superior bajo headers fijos y componentes desplegables propios sin barras de navegación cruzada redundantes.
2. **Telemetría Edge con 0 escrituras KV y proveedores keyless verificados:**
   - En `status.edmarod.com`, únicamente el Cron Trigger (`*/5 * * * *`) persiste estado en `STATUS_KV`; las sondas interactivas (`/api/ping`) ejecutan fetches efímeros en el Worker sin escribir en KV.
   - En `data.edmarod.com`, los mapas base usan exclusivamente endpoints públicos sin clave de **Esri ArcGIS** (`World_Light_Gray_Base`, `World_Imagery`, `World_Dark_Gray_Base`) y los assets estáticos incorporan versionado (`?v=`) para evitar caché obsoleta en CDN.
3. **RBAC verificado siempre en servidor y contra base de datos:**
   - En `support.edmarod.com`, la autorización de mutaciones (`admin`, `agent`, `viewer`) se resuelve en Flask consultando el rol real de `Agent` en PostgreSQL mediante `X-Actor-Id`, devolviendo **`HTTP 403 Forbidden`** con código semántico (`RBAC_READ_ONLY`, `RBAC_NOT_ASSIGNEE`, `RBAC_REASSIGN_ADMIN_ONLY`) incluso ante cabeceras falsificadas, cubierto por tests automatizados en `pytest`.

## Consecuencias

- **Positivas:** cada proyecto destaca como aplicación independiente y coherente; la operación en Cloudflare se mantiene estrictamente en **$0/mes**; los mapas funcionan sin llaves ni marcas de agua; y el control de roles demuestra ingeniería backend real verificable desde el navegador o vía API.
- **Trade-offs:** mantener paletas independientes requiere disciplina de tokens CSS por repositorio, compensada por documentación clara en `docs.edmarod.com` y despliegues aislados vía Pull Request.
