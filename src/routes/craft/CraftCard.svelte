<script lang="ts">
  import Img from '$lib/Img.svelte';

  export let craft: Craft;

  let total = 0;

  const items = craft.images.map((image) => {
    const ratio = total;
    total += image.width / image.height;
    return { image, ratio };
  });

  const rows = [0, 1].map((row) => {
    return items
      .filter((item) => {
        return item.ratio < total * (row + 1) * 0.5 && item.ratio >= total * row * 0.5;
      })
      .map((ratio) => ratio.image);
  });
</script>

<a href="/craft/{craft.slug}" class="p-3 group flex gap-3">
  <div class="relative h-72 w-72 shrink-0 grow-0">
    <Img
      image={craft.coverImage}
      alt="{craft.title} cover image"
      class="w-full h-full object-cover rounded-lg"
    />
    <h2
      class="absolute bottom-0 inset-x-0 flex justify-center items-center h-14 px-2 rounded-b-lg backdrop-blur-sm bg-white/50 group-hover:bg-white/80"
    >
      <div class="uppercase font-bold text-slate-800 text-center leading-5">{craft.title}</div>
    </h2>
  </div>

  <div class="w-3/4 h-72 flex flex-col gap-3">
    {#each rows as row}
      <div class="flex h-1/2 overflow-x-hidden gap-3 items-start">
        {#each row as image}
          <Img {image} alt="{craft.title} image" class="h-full w-auto rounded-lg" />
        {/each}
      </div>
    {/each}
  </div>
</a>
