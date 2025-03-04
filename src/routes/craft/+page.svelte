<script lang="ts">
  import CraftCard from './CraftCard.svelte';

  import crafts from './craft';
</script>

<svelte:head>
  <title>Tim Wood | Craft</title>
</svelte:head>

<h2 class="font-bold text-3xl py-8 text-center tracking-widest uppercase">Craft</h2>

{#each crafts as craft}
  <CraftCard {craft} />
{/each}
