<script lang="ts">
  interface Props {
    children?: import('svelte').Snippet;
  }

  let { children }: Props = $props();
</script>

<div class="text-l font-serif italic max-w-prose text-pretty">
  {@render children?.()}
</div>
