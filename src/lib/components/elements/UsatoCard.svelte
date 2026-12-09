<script lang="ts">
  import { sbImg } from '$lib/storyblok';
  import { formatEuro, parsePrezzo } from '$lib/seo';

  export let story: any;
  /** Le prime card sono above the fold: niente lazy loading. */
  export let eager = false;

  $: prezzo = parsePrezzo(story.content.prezzo);
</script>

<a
  href="/usato/{story.slug}"
  class="group overflow-hidden rounded-xl bg-white shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
>
  <!-- Image -->
  <div class="group relative h-72 bg-gray-200 md:h-60">
    {#if story.content.immagine?.filename}
      <img
        src={sbImg(story.content.immagine.filename, 600, 300)}
        srcset="{sbImg(story.content.immagine.filename, 600, 300)} 600w, {sbImg(
          story.content.immagine.filename,
          900,
          450
        )} 900w"
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        width="600"
        height="300"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        alt={story.content.immagine.alt || story.content.titolo}
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
    {/if}
    {#if story.content.anno}
      <div
        class="bg-secondary absolute top-4 right-4 rounded-xl px-4 py-2 text-sm font-semibold text-white shadow-lg"
      >
        {story.content.anno}
      </div>
    {/if}
  </div>

  <!-- Content -->
  <div class="p-6">
    {#if story.content.marca}
      <p class="text-secondary mb-1 text-sm font-semibold tracking-wide uppercase">
        {story.content.marca}
      </p>
    {/if}
    <h2 class="group-hover:text-secondary mb-2 text-xl font-bold text-gray-900 transition-colors">
      {story.content.titolo}
    </h2>
    {#if story.content.sottotitolo}
      <p class="line-clamp-1 text-gray-600">
        {story.content.sottotitolo}
      </p>
    {/if}
    {#if prezzo}
      <p class="mt-3 text-lg font-bold text-gray-900">{formatEuro(prezzo)}</p>
    {/if}
    {#if story.published_at}
      <p class="mt-3 text-xs text-gray-400">
        {new Date(story.published_at).toLocaleDateString('it-IT', {
          day: '2-digit',
          month: 'short',
          year: 'numeric',
        })}
      </p>
    {/if}
  </div>
</a>
