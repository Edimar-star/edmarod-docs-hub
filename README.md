# Engineering Docs Hub — `docs.edmarod.com` (Proyecto 6)

- **Dominio:** `https://docs.edmarod.com`
- **Hosting:** Cloudflare Pages (capa gratuita, fuera del VPS)
- **Framework:** Astro 5 + Starlight

## Estructura de contenido

- `src/content/docs/build-log/` — Bitácora cronológica de avances por fase y proyecto.
- `src/content/docs/architecture/` — Diagramas y documentación técnica.
- `src/content/docs/adr/` — Architecture Decision Records.
- `src/content/docs/guides/` — Guías públicas y estándar de Git/PRs.

## Desarrollo local

```bash
npm install
npm run dev
```

## Build de producción (Cloudflare Pages)

- **Build command:** `npm run build`
- **Build output directory:** `dist`