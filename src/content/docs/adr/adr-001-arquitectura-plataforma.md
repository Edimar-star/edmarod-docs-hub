---
title: "ADR-001: Arquitectura base de la Engineering Platform"
description: Decisiones fundacionales sobre Cloudflare sin SPOF, VPS de 32 GB, seguridad Tailscale + Tunnel y simplicidad operativa.
sidebar:
  order: 1
---

- **Estado:** Aceptado
- **Fecha:** 2026-11-29

## Contexto
Operar 6 proyectos personales demostrables en producción, junto con portafolio y página de estado, manteniendo costos mensuales mínimos, seguridad estricta y trazabilidad real de ingeniería.

## Decisión

1. **Separar la capa pública del VPS:** `edmarod.com`, `status.edmarod.com` y `docs.edmarod.com` se despliegan en Cloudflare Pages y Workers para garantizar alta disponibilidad independiente del servidor.
2. **Operación 24/7 sobre VPS Ubuntu 26.04 (32 GB RAM / 500 GB SSD):** con 32 GB de RAM se descarta el apagado programado para demos públicas, evitando falsos *downtimes* y mejorando la experiencia para visitantes en cualquier huso horario.
3. **Cero puertos públicos en el VPS:** tráfico público vía Cloudflare Tunnel (`cloudflared`), administración privada exclusivamente vía Tailscale, y cadena `DOCKER-USER` en UFW (IPv4/IPv6) para evitar que Docker exponga puertos directamente a Internet.
4. **Simplicidad operativa en servicios de plataforma:** PostgreSQL unificado (1 DB/usuario por app), Redis, monitoreo interno ligero (**Beszel + Dozzle + Uptime Kuma**) y backups cifrados **Restic → Cloudflare R2** con prueba periódica de restore.

## Consecuencias
- **Positivas:** alta disponibilidad de la presencia pública, costos casi nulos fuera del VPS y seguridad robusta por defecto.
- **Trade-offs:** los proyectos de backend comparten hardware en el VPS, mitigado mediante límites estrictos de CPU/RAM, redes Docker separadas y backups probados en R2.