import { defineConfig } from 'astro/config';
// BASE: GitHub Pages serves the site under /ruidian-site/; the deploy workflow sets it. Local builds stay at /.
export default defineConfig({ base: process.env.BASE ?? '/', trailingSlash: 'always', build: { format: 'directory' } });
