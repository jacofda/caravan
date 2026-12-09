/** Dominio di produzione: usato per canonical, og:url, sitemap e dati strutturati. */
export const SITE_URL = 'https://vsomg.it';
export const SITE_NAME = 'Caravan OMG';
export const ORGANIZATION = {
  '@type': 'Organization',
  name: 'Officine Meccaniche Giacomella',
  url: SITE_URL,
  telephone: '+390461765169',
};

export const absoluteUrl = (path: string) => `${SITE_URL}${path.startsWith('/') ? '' : '/'}${path}`;

/** Testo semplice da un documento rich text di Storyblok (per description e JSON-LD). */
export function richTextToPlain(node: any): string {
  if (!node) return '';
  if (typeof node.text === 'string') return node.text;
  const children: any[] = Array.isArray(node.content) ? node.content : [];
  // Ogni nodo che non è testo (paragrafo, titolo, lista, a capo…) separa con uno spazio.
  return children
    .map((child) => richTextToPlain(child) + (child.type === 'text' ? '' : ' '))
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Tronca a `max` caratteri senza spezzare le parole (meta description ~155). */
export function truncate(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:.–-]+$/, '') + '…';
}

/** Prezzo numerico da un campo "number" di Storyblok (arriva come stringa); null se assente. */
export function parsePrezzo(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
}

export const formatEuro = (value: number) =>
  new Intl.NumberFormat('it-IT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(value);

/** <script type="application/ld+json"> sicuro da inserire con {@html}: neutralizza "</script>". */
export const jsonLd = (data: unknown) =>
  `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
