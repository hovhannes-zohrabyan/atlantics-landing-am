import type { APIRoute } from 'astro';

/**
 * Lets every crawler in, including search engines and AI assistants
 * (GPTBot, ClaudeBot, PerplexityBot, Google-Extended…), so the site can
 * show up in AI answers as well as in search results.
 */
export const GET: APIRoute = ({ site }) =>
  new Response(
    ['User-agent: *', 'Allow: /', '', `Sitemap: ${new URL('sitemap-index.xml', site)}`, ''].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
