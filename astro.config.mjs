// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.edmarod.com',
  integrations: [
    starlight({
      title: 'Engineering Docs',
      description: 'Documentación viva, arquitectura interactiva, ADRs y Build Log del ecosistema edmarod.com.',
      favicon: '/favicon.svg',
      logo: {
        src: './src/assets/er-logo.svg',
        alt: 'edmarod Engineering Docs',
      },
      customCss: ['./src/styles/custom.css'],
      components: {
        ThemeSelect: './src/components/ThemeToggle.astro',
        Search: './src/components/Search.astro',
      },
      head: [
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
          },
        },
        {
          tag: 'script',
          content:
            "if(!localStorage.getItem('starlight-theme')){localStorage.setItem('starlight-theme','light');document.documentElement.dataset.theme='light';}",
        },
      ],
      defaultLocale: 'root',
      locales: {
        root: { label: 'Español', lang: 'es' },
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/Edimar-star/edmarod-docs-hub' },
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
      ],
    }),
  ],
});
