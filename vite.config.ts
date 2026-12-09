import { fileURLToPath } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { loadEnv, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/**
 * Metadados que dependem do domínio (canonical, og:url e URL absoluta da imagem OG).
 * O domínio vem de VITE_SITE_URL ou, na Vercel, de VERCEL_PROJECT_PRODUCTION_URL.
 * Sem domínio, as tags dependentes dele são removidas: nenhum endereço é inventado.
 */
function siteMeta(siteUrl: string): Plugin {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      if (siteUrl) return html.replaceAll('__SITE_URL__', siteUrl);
      return html
        .replace(/^\s*<link rel="canonical"[^>]*__SITE_URL__[^>]*>\n/m, '')
        .replace(/^\s*<meta property="og:url"[^>]*__SITE_URL__[^>]*>\n/m, '')
        .replaceAll('__SITE_URL__', '');
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const siteUrl = (env.VITE_SITE_URL || (vercelHost ? `https://${vercelHost}` : '')).replace(
    /\/$/,
    '',
  );

  return {
    plugins: [react(), tailwindcss(), siteMeta(siteUrl)],
    resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: ['./tests/setup.ts'],
      include: ['tests/**/*.test.{ts,tsx}'],
      css: false,
    },
  };
});
