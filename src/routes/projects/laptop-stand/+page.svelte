<script lang="ts">
  import { Caption, Image, Intro, SplitView, NextProject } from '$lib/projects/index';

  import explodedAxonImage from './images/exploded-axon.png?as=withColor';
  import isoImage from './images/iso.png?as=withColor';
  import orthographicImage from './images/orthographic.png?as=withColor';

  import project from './project';
</script>

<Intro {project} />

<SplitView align="center" spacing="2|1">
  {#snippet left()}
    <Image src={explodedAxonImage} alt="TBD" />
  {/snippet}
  {#snippet right()}
    <Caption>
      Visual studies on changing field of view when adjacent floor plates are shifted vertically and
      horizontally.
    </Caption>
  {/snippet}
</SplitView>

<SplitView align="center" spacing="2|1">
  {#snippet left()}
    <Image src={orthographicImage} alt="TBD" />
  {/snippet}
  {#snippet right()}
    <Caption>
      Visual studies on changing field of view when adjacent floor plates are shifted vertically and
      horizontally.
    </Caption>
  {/snippet}
</SplitView>

<NextProject {project} />
