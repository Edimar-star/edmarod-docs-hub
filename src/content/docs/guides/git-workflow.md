---
title: Estándar de Git, Ramas y Commits Atómicos
description: Reglas obligatorias de versionado, ramas, Pull Requests y commits pequeños para todos los repositorios de edmarod.com.
sidebar:
  order: 1
---

## Reglas obligatorias

1. **Cero cambios directos en `dev` o `prod`:** toda modificación pasa por Git, Pull Request y despliegue reproducible.
2. **Rama `main` protegida:** prohibido hacer push directo a `main` en todos los repositorios.
3. **Commits atómicos y cortos:** evitar mega-commits. Cada cambio lógico va en su propio commit con mensaje en formato *Conventional Commits* (máx. 72 caracteres).

## Convención de ramas

```text
feat/<descripcion-corta>
fix/<descripcion-corta>
docs/<descripcion-corta>
chore/<descripcion-corta>
refactor/<descripcion-corta>
```

## Ejemplos de commits limpios

```text
feat(excel): add yaml schema parser
test(excel): add unit tests for invalid columns
fix(monitoring): change dozzle host port from 8080 to 8088
docs(build-log): document phase 0 to 2 milestones
```