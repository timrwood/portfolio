<script lang="ts">
  interface Props {
    children?: import('svelte').Snippet;
  }

  let { children }: Props = $props();
</script>

<div class="font-serif space-y-4 text-pretty max-w-prose">
  {@render children?.()}
</div>
