import type { APIRoute } from 'astro';
import { site } from '../data/site';

export const GET: APIRoute = () =>
  new Response(site.live ? `User-agent: *\nAllow: /\nSitemap: ${new URL('sitemap-index.xml', site.url)}\n` : 'User-agent: *\nDisallow: /\n');
