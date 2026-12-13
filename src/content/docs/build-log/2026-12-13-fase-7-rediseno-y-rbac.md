---
title: "2026-12-13 — Fase 7: Identidad por Dominio, Three.js, Mapas Esri y RBAC en Servidor"
description: Rediseño proyecto por proyecto de las 6 plataformas de edmarod.com con paletas propias, telemetría cero-KV, mapas sin API key y autorización 403 verificada en PostgreSQL.
sidebar:
  order: 5
---

## Resumen de hitos

En lugar de aplicar una plantilla genérica compartida, la **Fase 7** rediseñó y endureció **cada proyecto de forma individual** para darle personalidad visual propia, eliminar navegación cruzada redundante, reemplazar controles `<select>` nativos inconsistentes y resolver hallazgos reales en producción manteniendo **$0/mes en Cloudflare Free Tier**.

| Proyecto | Paleta propia | Mejora técnica clave |
| --- | --- | --- |
| **`edmarod.com`** | Atardecer 3D + Clásico Alabaster & Navy | 2 mundos Three.js (Autopista + Patio de Grúa), Modo Clásico con pausa WebGL y CV PDF ATS de 1 página |
| **`status.edmarod.com`** | System Monitor Alabaster + Navy + Emerald | Osciloscopio en vivo vía `/api/ping` (**0 escrituras KV**), Light/Dark toggle y limpieza de placeholders |
| **`excel.edmarod.com`** | Sage Paper + Forest Emerald (`#107c41`) | Stepper de 4 etapas, `POST /api/inspect`, checklist interactivo de reglas, preset Q4 y dropdowns custom |
| **`data.edmarod.com`** | Arctic Sky + Cerulean (`#0369a1`) + Ember | Migración de CARTO (requería API key) a **3 capas Esri ArcGIS keyless**, HUD de coordenadas y DuckDB en paralelo |
| **`support.edmarod.com`** | Lavender-Slate + Royal Indigo (`#4f46e5`) | `Ticket Desk`, `Team Board`, `Deploy & Playbook`, **RBAC server-side (`403 Forbidden`)** y drawer portátil `<= 1260px` |
| **`docs.edmarod.com`** | Warm Parchment + Burnt Copper (`#b45309`) | Rediseño editorial Light/Dark, topología real Traefik/Coolify, Build Log Fase 7 y ADR-003 |

---

## Detalles técnicos destacados

### 1. Portafolio 3D + Modo Clásico + CV ATS (`edmarod.com`)
- **Dos mundos interactivos en Three.js:** conducción en autopista con 4 carriles, desvíos suavizados, sistema de turbo/tokens, tráfico con colisiones y un segundo mundo de operador de grúa gigante para inspeccionar proyectos como contenedores descargados en banda transportadora.
- **Modo Clásico eficiente:** conmutador para ver el portafolio en formato ejecutivo limpio que detiene el loop WebGL para ahorrar CPU/batería, e incluye botón de exportación a **CV PDF ATS de 1 página** fiel a la estructura LaTeX.

### 2. System Monitor sin agotar la cuota gratuita de KV (`status.edmarod.com`)
- **El problema:** añadir un monitor tipo *Task Manager* con refresco en tiempo real podía agotar el límite diario de **1,000 escrituras/día** de Cloudflare KV Free Tier si cada carga escribía métricas.
- **La solución:** el Cron Trigger (`*/5 * * * *`) sigue siendo el único escritor a `STATUS_KV` (~288 escrituras/día), mientras el endpoint en vivo **`GET /api/ping`** mide latencias directas al vuelo en memoria del Worker con **0 escrituras KV**.
- Se retiró la entrada inexistente `platform.edmarod.com` y se limpiaron los enlaces cruzados del header y footer.

### 3. Migración de mapas base sin API key (`data.edmarod.com`)
- **Incidente detectado:** los tiles públicos de CARTO comenzaron a devolver marcas de agua `API KEY REQUIRED` (2 KB PNG).
- **Solución:** reemplazo inmediato por 3 capas gratuitas sin clave de **Esri ArcGIS** (`Canvas`, `Satellite` y `Dark`) sincronizadas con el tema Light/Dark, más *cache busting* (`?v=2.0.0`) y purga de caché en Cloudflare Edge para evitar assets estáticos antiguos (`HIT`).

### 4. Autorización RBAC real en el backend (`support.edmarod.com`)
- **Regla de seguridad:** bloquear botones en React no equivale a seguridad. El backend Flask valida `X-Actor-Id` directamente contra la tabla `agents` en **PostgreSQL** antes de permitir cualquier mutación (`PATCH /api/v1/conversations/:id` o envío de respuestas):
  - **`admin` (Elena):** control total sobre tickets, prioridades, reasignaciones y notas.
  - **`agent` (Carlos):** puede editar tickets propios o sin asignar y publicar notas internas; intentar editar un ticket de otro ingeniero o reasignarlo a terceros devuelve **`403 Forbidden`**.
  - **`viewer` (Sofia):** solo lectura estricta; cualquier intento de escritura —incluso falsificando el header `X-Actor-Role: admin`— es rechazado con **`403 Forbidden`** (`RBAC_READ_ONLY`), validado tanto en `pytest` como contra producción.
- **Usabilidad en pantallas de portátil (`<= 1260px`):** barra superior de una sola línea y panel derecho **Inspector** colapsable en modo *drawer* deslizante para no comprimir la conversación ni las acciones.

---

## Lecciones operativas de Fase 7
1. **Versionado de assets estáticos detrás de Cloudflare CDN:** los archivos `.css` y `.js` sin hash o query versionada pueden quedar servidos desde caché Edge tras un despliegue en Coolify. Añadir `?v=x.y.z` (o hashes de Vite) y purgar la zona evita desfasajes visuales.
2. **Dropdowns nativos `<select>` en Dark Mode:** en Windows/Chromium, el menú emergente nativo hereda estilos grises del sistema si no se usa un componente temático propio o `color-scheme` explícito. Reemplazar los selectores críticos por componentes accesibles propios unificó la experiencia visual en `excel`, `data` y `support`.
3. **Iteración proyecto por proyecto:** cerrar diseño, pruebas, PR, despliegue y verificación en vivo de una aplicación antes de pasar a la siguiente redujo regresiones y mantuvo cada repositorio limpio.
