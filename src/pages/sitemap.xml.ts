import type { APIRoute } from 'astro';

// Every real page (not the 404 page or the redirects from old URLs), at the URLs the canonical tags use
const paths = Object.keys(import.meta.glob('./**/*.astro'))
  .filter((f) => !f.endsWith('/404.astro'))
  .map((f) => f.slice(1).replace(/index\.astro$/, '').replace(/\.astro$/, '/'))
  .sort();

export const GET: APIRoute = ({ site }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
      paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n') +
      `\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
