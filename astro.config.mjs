import { defineConfig } from 'astro/config';
const repository = process.env.GITHUB_REPOSITORY?.split('/');
const owner = repository?.[0];
const repo = repository?.[1];
const userSite = owner && repo?.toLowerCase() === `${owner.toLowerCase()}.github.io`;
export default defineConfig({
  output: 'static',
  site: process.env.PUBLIC_SITE_URL || (owner ? `https://${owner}.github.io` : undefined),
  base: process.env.PUBLIC_BASE_PATH || (owner && !userSite ? `/${repo}` : '/'),
  trailingSlash: 'always',
  build: { format: 'directory' },
});
