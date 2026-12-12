// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.edmarod.com',
  integrations: [
    starlight({
      title: 'edmarod.com / Engineering Docs',
      description: 'Documentación viva, arquitectura, ADRs y Build Log del ecosistema edmarod.com.',
      logo: {
        src: './src/assets/er-logo.svg',
      },
      customCss: ['./src/styles/custom.css'],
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
          label: 'Ecosistema en vivo',
          items: [
            { label: 'Portafolio (edmarod.com)', link: 'https://edmarod.com' },
            { label: 'System Status', link: 'https://status.edmarod.com' },
            { label: 'Excel Engine', link: 'https://excel.edmarod.com' },
            { label: 'Data / ML Lakehouse', link: 'https://data.edmarod.com' },
            { label: 'Support Desk', link: 'https://support.edmarod.com' },
          ],
        },
      ],
    }),
  ],
});