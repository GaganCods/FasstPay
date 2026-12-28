import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fasstpay.com',
  trailingSlash: 'never',
  integrations: [
    react(),
    sitemap({
      filter: (page) =>
        !page.endsWith('.html') &&
        !page.endsWith('/financial-services') &&
        !page.endsWith('/financial-services/') &&
        !page.includes('/404'),
    }),
  ],
  // Note: legacy *.html -> clean URL 301 redirects are configured at the edge
  // in vercel.json so Astro's static build doesn't emit colliding *.html/
  // directories that cause self-redirect loops on static preview servers.
  vite: {
    plugins: [tailwindcss()],
  },
});
