import type { Handle } from '@sveltejs/kit';
import { SITE_URL } from '$lib/seo';

/**
 * Il sottodominio Netlify reindirizza (301) al dominio di produzione, mantenendo percorso e query.
 * Le anteprime di deploy (deploy-preview-N--omg-caravan.netlify.app) restano raggiungibili.
 */
const NETLIFY_HOST = 'omg-caravan.netlify.app';

export const handle: Handle = async ({ event, resolve }) => {
  if (event.url.host === NETLIFY_HOST) {
    return new Response(null, {
      status: 301,
      headers: { location: `${SITE_URL}${event.url.pathname}${event.url.search}` },
    });
  }
  return resolve(event);
};
