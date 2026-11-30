// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.edmarod.com',
  integrations: [
    starlight({
      title: 'edmarod · Docs Hub',
      description: 'Documentación viva, arquitectura, ADRs y Build Log del ecosistema edmarod.com.',
      defaultLocale: 'root',
      locales: {
        root: { label: 'Español', lang: 'es' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Edimar-star' },
      ],
      sidebar: [
        { label: 'Inicio', link: '/' },
        {
          label: 'Build Log',
          autogenerate: { directory: 'build-log' },
        },
        {
          label: 'Arquitectura',
          autogenerate: { directory: 'architecture' },
        },
        {
          label: 'ADRs',
          autogenerate: { directory: 'adr' },
        },
        {
          label: 'Guías y Estándares',
          autogenerate: { directory: 'guides' },
        },
        {
          label: 'Enlaces en vivo',
          items: [
            { label: 'System Status', link: 'https://status.edmarod.com' },
            { label: 'Portafolio', link: 'https://edmarod.com' },
          ],
        },
      ],
    }),
  ],
});