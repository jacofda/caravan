<script lang="ts">
  export let url: string;
  let open = false;

  // YouTube/Vimeo -> iframe embed, altrimenti file video diretto (mp4, webm...).
  function getEmbed(raw: string): { type: 'iframe' | 'file'; src: string; vertical?: boolean } {
    const link = raw.trim();
    const yt = link.match(
      /(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([\w-]{11})/
    );
    if (yt)
      return {
        type: 'iframe',
        src: `https://www.youtube.com/embed/${yt[1]}?autoplay=1&rel=0`,
        vertical: link.includes('/shorts/'),
      };
    const vimeo = link.match(/vimeo\.com\/(?:video\/)?(\d+)/);
    if (vimeo)
      return { type: 'iframe', src: `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1` };
    return { type: 'file', src: link };
  }

  $: embed = getEmbed(url);

  function close() {
    open = false;
  }
  function onKeydown(e: KeyboardEvent) {
    if (open && e.key === 'Escape') close();
  }
</script>

<svelte:window on:keydown={onKeydown} />

<button
  type="button"
  class="group relative flex w-full cursor-pointer items-center gap-5 overflow-hidden rounded-2xl bg-gray-900 p-5 text-left text-white shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:gap-6 sm:p-6"
  on:click={() => (open = true)}
>
  <!-- Stessi accenti del footer -->
  <span class="from-secondary via-primary to-secondary absolute inset-x-0 top-0 h-1 bg-linear-to-r"
  ></span>
  <span
    class="bg-secondary/10 pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full blur-3xl"
  ></span>
  <span class="relative flex h-16 w-16 shrink-0 items-center justify-center sm:h-20 sm:w-20">
    <span class="bg-secondary absolute inset-0 rounded-full opacity-40 motion-safe:animate-ping"
    ></span>
    <span
      class="bg-secondary relative flex h-full w-full items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110"
    >
      <svg
        class="ml-1 h-8 w-8 sm:h-9 sm:w-9"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M8 5v14l11-7z" />
      </svg>
    </span>
  </span>
  <span class="relative min-w-0 flex-1">
    <span class="block text-xl font-bold sm:text-2xl">Guarda il video</span>
    <span class="mt-1 block text-sm text-gray-300 sm:text-base"
      >Scopri tutti i dettagli in video</span
    >
  </span>
  <span
    class="group-hover:bg-secondary group-hover:border-secondary relative hidden shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 font-semibold transition-colors duration-300 sm:inline-flex"
  >
    Guarda ora
    <svg
      class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </span>
</button>

{#if open}
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
    <button class="absolute inset-0 cursor-default" on:click={close} aria-label="Chiudi video"
    ></button>
    <button
      class="absolute top-4 right-4 z-10 cursor-pointer text-3xl text-white"
      on:click={close}
      aria-label="Chiudi">&times;</button
    >
    {#if embed.type === 'iframe'}
      <div
        class={`relative overflow-hidden rounded-xl shadow-2xl ${
          embed.vertical ? 'aspect-9/16 h-[85vh] max-w-full' : 'aspect-video w-full max-w-5xl'
        }`}
      >
        <iframe
          src={embed.src}
          title="Video"
          class="h-full w-full"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
        ></iframe>
      </div>
    {:else}
      <!-- Dimensioni naturali del video (verticale o orizzontale), limitate allo schermo -->
      <!-- svelte-ignore a11y_media_has_caption -->
      <video
        src={embed.src}
        class="relative max-h-[85vh] max-w-full rounded-xl bg-black shadow-2xl"
        controls
        autoplay
        playsinline
      ></video>
    {/if}
  </div>
{/if}
