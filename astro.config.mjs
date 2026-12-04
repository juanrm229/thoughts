// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import remarkWikilinks from './src/lib/remark-wikilinks.mjs';

export default defineConfig({
  site: 'https://thoughts.example.com',
  integrations: [mdx(), react()],
  markdown: {
    remarkPlugins: [remarkWikilinks],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
