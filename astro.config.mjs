// @ts-check
import { fileURLToPath, URL } from 'node:url';

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const bwCodeTheme = JSON.parse(fs.readFileSync('./src/shiki/bw-theme.json', 'utf8'));
const bwCodeThemeDark = JSON.parse(fs.readFileSync('./src/shiki/bw-theme-dark.json', 'utf8'));

export default defineConfig({
	site: 'https://frankharkins.github.io',
	base: '/blog',
	integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    syntaxHighlight: 'shiki',
    shikiConfig: {
      defaultColor: false,
      themes: {
        light: bwCodeTheme,
        dark: bwCodeThemeDark,
      }
    }
  },
});
