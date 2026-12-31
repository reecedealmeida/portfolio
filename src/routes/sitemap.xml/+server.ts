import { resume, site } from '$lib/portfolio';

export const prerender = true;

export const GET = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = ['/', resume].map((path) => `  <url><loc>${site}${path}</loc><lastmod>${today}</lastmod></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'content-type': 'application/xml' } });
};
