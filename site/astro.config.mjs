import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { execSync } from 'node:child_process';

// <lastmod> = date of the last commit that changed the site (falls back to the build date)
let lastmod = new Date();
try { lastmod = new Date(execSync('git log -1 --format=%cI -- .', { encoding: 'utf8' }).trim()) || lastmod; } catch {}
if (isNaN(lastmod.getTime())) lastmod = new Date();

export default defineConfig({
  site: 'https://solaceproduction.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ serialize: (item) => ({ ...item, lastmod: lastmod.toISOString() }) })],
});
