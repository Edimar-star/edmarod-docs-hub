# Engineering Docs Hub — `docs.edmarod.com` (Proyecto 6)

- **Dominio:** `https://docs.edmarod.com`
- **Hosting:** Cloudflare Pages (fuera del VPS, sin SPOF)
- **Stack sugerido:** Astro Starlight (Markdown/MDX + Mermaid + búsqueda estática)

## Propósito

Documentar de forma continua, pública y verificable todo lo que se construye y opera en el ecosistema `edmarod.com`:
- `content/build-log/` — Bitácora cronológica de avances por fase y proyecto.
- `content/architecture/` — Diagramas y documentación técnica por proyecto.
- `content/adr/` — Architecture Decision Records (decisiones y trade-offs).
- `content/guides/` — Runbooks públicos, estándar de Git/PRs y guías operativas.

## Flujo de actualización

Cada hito relevante en cualquiera de los proyectos se documenta mediante rama + commits atómicos + Pull Request en este repositorio. Al hacer merge a `main`, Cloudflare Pages publica automáticamente `docs.edmarod.com`.
