<script lang="ts">
  import type { PageData } from './$types';
  import PageHeader from '$lib/components/elements/PageHeader.svelte';
  import UsatoCard from '$lib/components/elements/UsatoCard.svelte';
  import { sbImg } from '$lib/storyblok';
  import { SITE_NAME, absoluteUrl, breadcrumbJsonLd, jsonLd } from '$lib/seo';

  export let data: PageData;

  const title = `Roulotte e caravan usati in vendita in Valsugana | ${SITE_NAME}`;
  const description =
    'Roulotte, caravan e mezzi usati in vendita, selezionati dalle Officine Meccaniche Giacomella in Valsugana (Trentino): foto, caratteristiche e prezzi.';
  const canonical = absoluteUrl('/usato');

  $: ogImage = data.stories.find((s) => s.content.immagine?.filename)?.content.immagine.filename;

  $: structuredData = [
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Usato', path: '/usato' },
    ]),
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Mezzi usati in vendita',
      itemListElement: data.stories.map((story, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: absoluteUrl(`/usato/${story.slug}`),
        name: story.content.titolo,
      })),
    },
  ];
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={description} />
  <link rel="canonical" href={canonical} />

  <meta property="og:type" content="website" />
  <meta property="og:site_name" content={SITE_NAME} />
  <meta property="og:locale" content="it_IT" />
  <meta property="og:url" content={canonical} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  {#if ogImage}
    <meta property="og:image" content={sbImg(ogImage, 1200, 630, 'jpeg')} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
  {/if}
  <meta name="twitter:card" content="summary_large_image" />

  {@html jsonLd(structuredData)}
</svelte:head>

<PageHeader
  title="Usato"
  subtitle="Roulotte, caravan e mezzi usati disponibili in Valsugana"
  breadcrumbs={[{ label: 'Home', href: '/' }, { label: 'Usato' }]}
/>

<div class="container mx-auto px-4 py-16">
  <section class="pb-10">
    <!-- Grid degli annunci attivi -->
    <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
      {#each data.stories as story, i}
        <UsatoCard {story} eager={i < 3} />
      {/each}
    </div>

    {#if data.stories.length === 0}
      <div class="py-12 text-center text-gray-500">
        <svg
          class="mx-auto mb-6 h-16 w-16 text-gray-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M18 19V9a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v8a2 2 0 0 0 2 2h2" />
          <path d="M2 9h3a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H2" />
          <path d="M22 17v1a1 1 0 0 1-1 1H10v-9a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v9" />
          <circle cx="8" cy="19" r="2" />
        </svg>
        <p class="text-xl font-semibold text-gray-700">
          Al momento non abbiamo mezzi usati da proporre.
        </p>
        <p class="mt-2 text-base">
          Torna a trovarci presto: il nostro parco mezzi si aggiorna di frequente. Nel frattempo,
          contattaci pure per comunicarci ciò che stai cercando.
        </p>
      </div>
    {/if}
  </section>
</div>
