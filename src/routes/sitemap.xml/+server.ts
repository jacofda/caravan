import type { RequestHandler } from './$types';
import { absoluteUrl } from '$lib/seo';

interface SbStory {
  full_slug: string;
  published_at: string | null;
  updated_at: string;
  content: { attivo?: boolean };
}

const STATIC_PAGES = ['/', '/chi-siamo', '/caravan', '/articoli', '/usato', '/contatti'];

// Stessa fonte e stessa versione ("draft") usate dalle pagine del sito.
async function stories(fetch: typeof globalThis.fetch, component: string, folder: string) {
  const params = new URLSearchParams({
    token: import.meta.env.VITE_STORYBLOK_DELIVERY_API_TOKEN,
    version: 'draft',
    starts_with: `${folder}/`,
    per_page: '100',
    'filter_query[component][in]': component,
  });
  const res = await fetch(`https://api.storyblok.com/v2/cdn/stories?${params}`);
  if (!res.ok) return [];
  return ((await res.json()).stories ?? []) as SbStory[];
}

const escapeXml = (s: string) => s.replace(/[<>&'"]/g, (ch) => `&#${ch.charCodeAt(0)};`);

export const GET: RequestHandler = async ({ fetch }) => {
  const [caravan, articoli, usati] = await Promise.all([
    stories(fetch, 'Caravan', 'caravan'),
    stories(fetch, 'Articolo', 'articoli'),
    stories(fetch, 'Usato', 'usato'),
  ]);

  const entries = [
    ...STATIC_PAGES.map((path) => ({ loc: absoluteUrl(path), lastmod: null as string | null })),
    ...[...caravan, ...articoli, ...usati.filter((s) => s.content.attivo)].map((s) => ({
      loc: absoluteUrl(`/${s.full_slug}`),
      lastmod: (s.published_at ?? s.updated_at)?.slice(0, 10) ?? null,
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) =>
      `  <url><loc>${escapeXml(e.loc)}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(body, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
