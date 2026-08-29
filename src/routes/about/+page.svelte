<script>
  import { SplitView, Image } from '$lib/projects';
  import LinkedInLogo from './LinkedInLogo.svelte';
  import InstagramLogo from './InstagramLogo.svelte';
  import BlueskyLogo from './BlueskyLogo.svelte';
  import EventLog from './EventLog.svelte';

  import profileImage from './images/profile.jpg?as=withColor';
</script>

<svelte:head>
  <title>Tim Wood | About Me</title>
</svelte:head>

<SplitView spacing="1|2">
  {#snippet left()}
    <div>
      <Image src={profileImage} alt="A portrait of Tim Wood" className="rounded-full" />
      <div class="flex justify-center pt-12">
        <a href="https://www.linkedin.com/in/trwood/" class="p-3 hover:text-slate-600">
          <LinkedInLogo />
        </a>
        <a href="https://www.instagram.com/timrwood" class="p-3 hover:text-slate-600">
          <InstagramLogo />
        </a>
        <a href="https://bsky.app/profile/timwood.work" class="p-3 hover:text-slate-600">
          <BlueskyLogo />
        </a>
      </div>
    </div>
  {/snippet}
  {#snippet right()}
    <div>
      <h2 class="pb-6 text-4xl font-bold">Tim Wood</h2>
      <h3 class="pb-6 text-2xl font-bold">Architectural Designer</h3>
      <div class="max-w-prose space-y-6 font-serif leading-loose text-pretty">
        <p>
          Tim is an architectural designer who uses his past experiences in art, filmmaking, and
          software development in the field of architecture. He lives with his wife, two children,
          and dog in the Chicago suburbs, in a house with an
          <a class="text-blue-600 hover:underline" href="/projects/play-frame">open-air a-frame</a> he
          built in their backyard.
        </p>
        <p>
          Tim currently works at <a
            href="https://www.som.com/"
            class="text-blue-600 hover:underline">SOM</a
          >.
        </p>
      </div>
    </div>
  {/snippet}
</SplitView>

<EventLog />
