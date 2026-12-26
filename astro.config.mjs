import { defineConfig } from 'astro/config';

// User site (ShawnDM.github.io) is served from the domain root,
// so no `base` path is needed. If a custom domain is added later,
// update `site` and add a public/CNAME file.
export default defineConfig({
  site: 'https://portfolio.shawnlabs.com',
});
