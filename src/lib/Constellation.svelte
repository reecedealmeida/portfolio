<script lang="ts">
  import { drawSky } from './sky';
  let { theme, paused }: { theme: 'light' | 'dark'; paused: boolean } = $props();
  let sky: HTMLCanvasElement;
  $effect(() => drawSky(sky, theme, paused));

  // Shared vertices tie the hull, fins and exhaust into one constellation.
  const hull = [
    [0,-172],[-24,-134],[-39,-91],[-45,-44],[-44,3],[-35,49],
    [-26,75],[26,75],[35,49],[44,3],[45,-44],[39,-91],[24,-134]
  ];
  const details = [[-88,53],[-101,112],[88,53],[101,112],[-22,91],[22,91],[0,91],
    [-12,133],[5,178],[17,121],[-31,153],[24,163],[0,215],[0,-94],[-4,31],[0,52]];
  const windowNodes = Array.from({length:10},(_,i)=>{
    const angle=i*Math.PI/5;
    return [Math.round(23*Math.cos(angle)),Math.round(-40+23*Math.sin(angle))];
  });
  const nodes=[...hull,...details,...windowNodes];
  const outline = [[0,1,2,3,4,5,6,7,8,9,10,11,12,0],[2,26,11],[4,13,14,6],[9,15,16,7],
    [5,28,8],[6,17,19,18,7],[17,20,21,22,18],[...windowNodes.map((_,i)=>i+29),29]];
  const cross = [[1,26,12],[2,35],[11,38],[3,34],[10,29],[4,33,27,30,9],[5,27,8],
    [4,27,9],[13,5],[15,8],[14,5],[16,8],[6,28,7],[17,19,22,20,19],[20,23,25,21,24,22],[25,24]];
  const lights = [0,1,3,5,7,10,11,13,14,16,19,20,21,26,27,30,34,37];
  const stars = nodes.map(([x,y],i)=>({x,y,bright:lights.includes(i)}));
  const points=(ids:number[])=>ids.map(i=>nodes[i].join(',')).join(' ');
</script>
<div class={['space', {paused}]} aria-hidden="true">
  <canvas bind:this={sky}></canvas>
  <svg class="rocket" viewBox="-237 -227 474 474" fill="none">
    <defs>
      <radialGradient id="shine">
        <stop stop-color="currentColor" stop-opacity=".52" />
        <stop offset="1" stop-color="currentColor" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <g transform="rotate(37)" class="craft">
      <g stroke="currentColor" stroke-linejoin="round" stroke-linecap="round">
        {#each cross as path}
          <polyline points={points(path)} opacity=".23" stroke-width=".92" />
        {/each}
        {#each outline as path}
          <polyline points={points(path)} opacity=".76" stroke-width="1.25"/>
        {/each}
        <path d="M-20 101L-48 207M22 103L43 190M0 155L0 238" opacity=".37" stroke-width=".8" stroke-dasharray="16 9 32 6"/>
      </g>
      {#each stars as {x,y,bright},i}
        <g transform={'translate('+x+' '+y+')'} class={{ twinkle:bright }} style:animation-delay={(-i*.73)+'s'}>
          {#if bright}<circle r={i===0?22:12} fill="url(#shine)"/>{/if}
          <circle r={i===0?4:bright?2.9:1.95} fill={bright?'var(--core)':'currentColor'}/>
          {#if i===0 || i===3 || i===16 || i===21}
            <path d="M0 -11L1 0 0 11 -1 0ZM-10 0L0 -1 10 0 0 1Z" fill="var(--core)" transform="rotate(-37)"/>
          {/if}
        </g>
      {/each}
    </g>
  </svg>
</div>
<style>
 .space,canvas {position:absolute;inset:0;height:100%;width:100%;pointer-events:none}
 .space {overflow:hidden;--core:#ffebad;color:var(--yellow)}
 canvas {mask-image:radial-gradient(ellipse 32% 40% at 30% 50%,transparent 45%,#000 104%)}
 .rocket {position:absolute;left:75.2%;top:49%;width:min(37vw,54svh,550px);transform:translate(-50%,-50%);overflow:visible}
 .twinkle {animation:twinkle 4s ease-in-out infinite alternate}
 .paused .twinkle {animation-play-state:paused}
 :global([data-theme='light']) .space {--core:#a35a05}
 @keyframes twinkle {from{opacity:.64}to{opacity:1}}
 @media (max-width:850px) {
   .rocket {left:79%;width:32vw}
 }
 @media (max-width:735px) {
   canvas {mask-image:radial-gradient(ellipse 75% 42% at 48% 46%,transparent 45%,#000 110%)}
   .rocket {width:min(37vw,170px);left:81%;top:82%}
 }
 @media (max-width:540px) {
   .rocket {width:clamp(110px,32vw,155px);top:13%;left:79%}
 }
 @media (max-height:680px) and (max-width:735px), (prefers-reduced-motion:reduce) {
   .twinkle{animation:none}
 }
 @media (max-height:680px) and (max-width:540px) { .rocket {display:none} }
</style>
