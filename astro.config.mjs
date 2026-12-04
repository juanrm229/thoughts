// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import remarkWikilinks from './src/lib/remark-wikilinks.mjs';

export default defineConfig({
  site: 'https://thoughts.example.com',
  integrations: [mdx(), react()],
  redirects: {
    '/simulasi': '/akuntansi/simulasi',
    '/simulasi/kopi-senja-1': '/akuntansi/simulasi/kopi-senja-1',
  },
  markdown: {
    remarkPlugins: [remarkWikilinks],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
