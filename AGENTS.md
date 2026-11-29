# Contexto del Repositorio: `docs-hub` (Ecosistema `edmarod.com`)

- **Rol:** Proyecto 6 — Engineering Docs Hub (docs.edmarod.com) alojado en Cloudflare Pages.
- **Stack:** Astro Starlight (Markdown/MDX + Mermaid + búsqueda estática).
- **Foco clave:** Documentar continuamente avances (content/build-log/), arquitectura, ADRs y guías públicas con entradas claras, concisas y actualizadas vía PR.
- **Docs bajo demanda:** README.md, content/build-log/

## Reglas obligatorias (Gemini/Antigravity, Claude Code y OpenCode)
1. **Flujo Git estricto:** nunca trabajar directo sobre `main` ni modificar entornos `dev`/`prod` directamente. Crear rama (`feat/...`, `fix/...`, `docs/...`, `chore/...`) y abrir PR en GitHub.
2. **Commits atómicos y pequeños:** divide el trabajo en varios commits enfocados (< ~300 líneas de lógica por commit). Mensajes cortos en formato Conventional Commits (<=72 chars), ej.: `feat(docs-hub): add health endpoint`.
3. **Seguridad:** jamás leer, imprimir ni commitear `.env`, secretos o datos reales de terceros.
4. **Ahorro de tokens:** lee solo los archivos necesarios para la tarea actual; ignora lockfiles, builds y datasets pesados.
5. **Trazabilidad:** al cerrar un hito o decisión importante, sugiere una breve actualización en `../docs-hub/content/build-log/`.
