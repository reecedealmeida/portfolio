<script lang="ts">
  import Cpu from '@lucide/svelte/icons/cpu';
  import Rocket from '@lucide/svelte/icons/rocket';
  import Flame from '@lucide/svelte/icons/flame';
  import FlaskConical from '@lucide/svelte/icons/flask-conical';
  import Lightbulb from '@lucide/svelte/icons/lightbulb';
  import Satellite from '@lucide/svelte/icons/satellite';
  import Server from '@lucide/svelte/icons/server';
  import { projects } from './portfolio';
  import Render from './Render.svelte';

  let { paused }: { paused: boolean } = $props();
  const icons = { flight: Cpu, oberth: Rocket, deploy: Server, ground: Flame, cubesat: Satellite, chamber: FlaskConical, lighting: Lightbulb };
  const options = projects.map(item=>({...item, Icon:icons[item.id]}));
  let chosen = $state(0);
  let project = $derived(projects[chosen]);
  function jump(event: KeyboardEvent, index: number) {
    let next: number;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight': next = (index + 1) % projects.length; break;
      case 'ArrowUp':
      case 'ArrowLeft': next = (index + projects.length - 1) % projects.length; break;
      case 'Home': next = 0; break;
      case 'End': next = projects.length - 1; break;
      default: return;
    }
    event.preventDefault();
    chosen = next;
    document.getElementById('tab-' + projects[next].id)?.focus();
  }
</script>

<section id="projects" aria-labelledby="projects-title" class="band">
  <div class="inner">
    <h2 id="projects-title">Projects<span>.</span></h2>
    <div class="project-grid">
      <div role="tablist" aria-orientation="vertical" aria-label="Engineering projects" class="options">
        {#each options as item, i}
          <button
            id={'tab-'+item.id} role="tab"
            aria-selected={chosen===i} aria-controls="project-detail"
            tabindex={i===chosen?0:-1} onclick={()=>chosen=i}
            onkeydown={event=>jump(event,i)}
          >
            <item.Icon size={21} strokeWidth={1.7} aria-hidden="true" />
            {item.name}
          </button>
        {/each}
      </div>
      <div role="tabpanel" id="project-detail" tabindex="0" aria-labelledby={'tab-'+project.id}>
        <Render {project} {paused} />
        <!-- Every project is in the page, so search engines and AI tools can read the ones that aren't showing. -->
        {#each projects as item, i}
          <div class="details" hidden={i!==chosen}>
            <div class="context">{item.context} · {item.year}</div>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <p>{item.result}</p>
            <ul aria-label="Tools and focus areas">
              {#each item.tools as tool}<li>{tool}</li>{/each}
            </ul>
          </div>
        {/each}
      </div>
    </div>
  </div>
</section>

<style>
  .project-grid{display:grid;grid-template-columns:minmax(245px,.42fr) 1fr;gap:clamp(2rem,6vw,6rem);align-items:start}
  .options{display:grid;gap:.42rem}
  .options button{display:flex;align-items:center;gap:.85rem;min-height:3.5rem;padding:.9rem 1rem;border-radius:12px;font:500 1.07rem/1.35 var(--display);color:var(--muted);text-align:left}
  .options button:hover{background:var(--hover);color:var(--text)}
  .options button[aria-selected=true]{background:var(--tint);color:var(--yellow)}
  .context{font-size:.93rem;font-weight:550;color:var(--yellow)}
  .details{animation:appear .22s ease-out}
  h3{margin:.7rem 0 1.2rem;font-size:clamp(1.7rem,3vw,2.2rem)}
  p+p{margin-top:1rem}
  ul{padding:0;margin:1.6rem 0 0;display:flex;gap:.55rem;flex-wrap:wrap;list-style:none}
  li{font-size:.89rem;color:var(--text);background:var(--surface);border:1px solid var(--line);border-radius:2rem;line-height:1.32;padding:.47rem .84rem}
  @keyframes appear{from{opacity:.4;transform:translateY(.18rem)}to{opacity:1;transform:translateY(0)}}
  @media(min-width:781px){#project-detail{min-height:21rem}}
  @media(max-width:780px){
    .project-grid{grid-template-columns:1fr;gap:1.85rem}
    .options{grid-template-columns:1fr 1fr;gap:.45rem}
    .options button{padding:.63rem .66rem;gap:.55rem;font-size:1rem;line-height:1.2;border:1px solid var(--line);min-height:3rem}
    .options button[aria-selected=true]{border-color:var(--yellow)}
    .options :global(svg){flex:none}
    .context{font-size:.87rem}
  }
  @media(max-width:450px){
    .options button{font-size:.94rem;gap:.42rem}
    .options :global(svg){width:1.1rem}
  }
</style>
