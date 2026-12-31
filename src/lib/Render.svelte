<script lang="ts">
  import { onMount, untrack } from 'svelte';
  import { asset } from '$app/paths';
  import type { Project } from './portfolio';
  import type { Viewer } from './renders/viewer';

  let { project, paused }: { project: Project; paused: boolean } = $props();
  let stage: HTMLElement;
  let canvas: HTMLCanvasElement;
  let viewer = $state.raw<Viewer>();
  let open = $state(true);
  let grab: { x: number; y: number } | undefined;
  let rest = 0;

  // The first model arrives open to match its picture. After that, each one opens as it appears.
  let first = true;
  $effect(() => {
    const id = project.id;
    if (!viewer) return;
    const still = untrack(() => paused);
    viewer.show(id, first || still);
    first = false;
    open = true;
    rest = 0;
    const timer = setTimeout(() => { if (viewer) viewer.apart = open; }, 400);
    return () => clearTimeout(timer);
  });

  function toggle() {
    open = !open;
    if (viewer) viewer.apart = open;
  }
  function press(event: PointerEvent) {
    grab = { x: event.clientX, y: event.clientY };
    canvas.setPointerCapture(event.pointerId);
  }
  function drag(event: PointerEvent) {
    if (!grab || !viewer) return;
    viewer.turn.x -= (event.clientX - grab.x) * .009;
    viewer.turn.y = Math.max(-1.3, Math.min(1.3, viewer.turn.y + (event.clientY - grab.y) * .006));
    grab = { x: event.clientX, y: event.clientY };
    rest = -4;
  }

  onMount(() => {
    let frame = 0, last = 0, clock = 3, seen = false, gone = false;
    const tick = (now: number) => {
      frame = 0;
      if (!seen || !viewer) return;
      const step = Math.min(.05, (now - last) / 1000);
      last = now;
      if (!paused) {
        clock += step;
        // Sway slowly unless someone is turning the model.
        if (!grab && (rest += step) > 0) viewer.turn.x += Math.cos(rest * .5) * .12 * step;
      }
      viewer.draw(clock, paused ? Infinity : step);
      frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(() => viewer?.resize(stage.clientWidth, stage.clientHeight));
    // Load the 3D code only when the section comes near.
    const near = new IntersectionObserver(async ([entry]) => {
      seen = entry.isIntersecting;
      if (!seen) return;
      if (!viewer) {
        const code = await import('./renders/viewer');
        if (gone || viewer) return;
        try { viewer = new code.Viewer(canvas); } catch { near.disconnect(); return; }
        size.observe(stage);
      }
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(tick); }
    }, { rootMargin: '300px' });
    near.observe(stage);
    return () => { gone = true; cancelAnimationFrame(frame); near.disconnect(); size.disconnect(); viewer?.dispose(); };
  });
</script>

<div class={['stage', { live: viewer }]} bind:this={stage}>
  <img src={asset(`/renders/${project.id}.webp`)} alt={project.render.alt} width="1200" height="640" />
  <canvas bind:this={canvas} aria-hidden="true" onpointerdown={press} onpointermove={drag} onpointerup={() => grab = undefined} onpointercancel={() => grab = undefined}></canvas>
  {#if viewer}
    <button type="button" onclick={toggle}>{open ? project.render.close : project.render.open}</button>
  {/if}
</div>

<style>
  .stage{position:relative;overflow:hidden;aspect-ratio:15/8;margin-bottom:1.7rem;border:1px solid var(--line);border-radius:12px;background:radial-gradient(ellipse at 50% 45%,color-mix(in srgb,var(--text) 36%,var(--surface)),color-mix(in srgb,var(--text) 8%,var(--surface)) 78%)}
  img,canvas{position:absolute;inset:0;width:100%;height:100%}
  img{object-fit:contain}
  .live img{opacity:0;pointer-events:none}
  canvas{cursor:grab;touch-action:pan-y}
  canvas:active{cursor:grabbing}
  .stage:not(.live) canvas{visibility:hidden}
  button{position:absolute;right:.8rem;bottom:.8rem;min-height:2.75rem;padding:.5rem 1.1rem;border:1px solid color-mix(in srgb,var(--text) 26%,transparent);border-radius:4rem;background:var(--paper);font:500 .95rem/1.3 var(--display)}
  button:hover{border-color:var(--yellow);color:var(--yellow)}
  @media(max-width:540px){
    .stage{aspect-ratio:4/3}
    button{right:.6rem;bottom:.6rem}
  }
</style>
