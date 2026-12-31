<script lang="ts">
  import '@fontsource-variable/outfit';
  import '@fontsource-variable/dm-sans';
  import { onMount } from 'svelte';
  import { asset } from '$app/paths';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import ArrowUpRight from '@lucide/svelte/icons/arrow-up-right';
  import Sun from '@lucide/svelte/icons/sun';
  import Moon from '@lucide/svelte/icons/moon';
  import Menu from '@lucide/svelte/icons/menu';
  import X from '@lucide/svelte/icons/x';
  import Pause from '@lucide/svelte/icons/pause';
  import Play from '@lucide/svelte/icons/play';
  import Projects from '$lib/Projects.svelte';
  import Constellation from '$lib/Constellation.svelte';
  import { site, title, summary, resume, profile, openSource, linkedin, sections, experience, education, skills, type Section } from '$lib/portfolio';
  import { person } from '$lib/person';
  import './style.css';

  let theme = $state<'dark'|'light'>('dark');
  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement;
  let current = $state<Section>('Home');
  let paused = $state(false);
  let reduced = $state(false);
  function persist(key: string, value: string) {
    try { localStorage.setItem(key,value); } catch { /* Private browsing can block storage. */ }
  }
  function changeTheme() {
    theme = theme==='dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    persist('rd-theme',theme);
  }
  function switchMotion() {
    paused = !paused;
    persist('rd-paused', String(paused));
  }
  function dismissMenu(event: KeyboardEvent) {
    if(event.key==='Escape' && menuOpen) {
      menuOpen=false;
      menuButton.focus();
    }
  }
  function closeOutside(event: Event) {
    if (menuOpen && event.target instanceof Element && !event.target.closest('header')) menuOpen=false;
  }
  onMount(()=>{
    theme = document.documentElement.dataset.theme==='light' ? 'light' : 'dark';
    try { paused=localStorage.getItem('rd-paused')==='true'; } catch {}
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const setMotion = () => reduced=motionQuery.matches;
    setMotion();
    motionQuery.addEventListener('change',setMotion);

    const items=sections.map(s=>document.getElementById(s.toLowerCase())!);
    const syncNav = () => {
      const last=window.scrollY+innerHeight >= document.documentElement.scrollHeight-3;
      const active=items.reduce((active,el,i)=>el.getBoundingClientRect().top<=innerHeight*.29?i:active,0);
      current=last ? 'Contact':sections[active];
    };
    const resized = () => {
      if(innerWidth>820) menuOpen=false;
      syncNav();
    };
    syncNav();
    window.addEventListener('scroll',syncNav,{passive:true});
    window.addEventListener('resize',resized);
    return ()=>{
      window.removeEventListener('scroll',syncNav);
      window.removeEventListener('resize',resized);
      motionQuery.removeEventListener('change',setMotion);
    };
  });
</script>

<svelte:head>
  <title>{title}</title>
  <meta name="description" content={summary} />
  <link rel="canonical" href={site+'/'} />
  <meta property="og:type" content="profile" />
  <meta property="og:url" content={site+'/'} />
  <meta property="og:site_name" content="Reece DeAlmeida" />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={summary} />
  <meta property="og:image" content={site+'/preview.jpg'} />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content="Reece DeAlmeida, Computer Engineering student at the University of Houston, beside a 3D model of a red supersonic rocket" />
  <meta name="twitter:card" content="summary_large_image" />
  <link rel="alternate" type="text/markdown" href={site+'/llms.txt'} title="Plain-text version" />
  {@html `<script type="application/ld+json">${person}<${''}/script>`}
  <meta name="theme-color" content={theme==='dark'?'#101113':'#faf9f6'} />
</svelte:head>
<svelte:window onkeydown={dismissMenu} onpointerdown={closeOutside} onfocusin={closeOutside}/>

<a href="#main" class="skip">Skip to content</a>
<header>
  <div class="inner mast">
    <a class="logo" href="#home" aria-label="Reece DeAlmeida, home" onclick={()=>menuOpen=false}>
      <img src={asset('/rd.svg')} width="49" height="33" alt="" />
    </a>
    <nav class={{open:menuOpen}} id="site-nav" aria-label="Main">
      {#each sections as section}
        <a href={'#'+section.toLowerCase()} aria-current={section===current?'location':undefined}
          onclick={()=>menuOpen=false}>{section}</a>
      {/each}
    </nav>
    <div class="controls">
      <button type="button" class="theme" onclick={changeTheme} aria-label={'Switch to '+(theme==='dark'?'light':'dark')+' mode'}>
        {#if theme==='dark'}<Sun size={20}/>{:else}<Moon size={20}/>{/if}
      </button>
      <a class="cv" href={profile} target="_blank" rel="noopener noreferrer">GitHub<ArrowUpRight size={17} aria-hidden="true"/></a>
      <button class="menu" bind:this={menuButton} aria-expanded={menuOpen} aria-controls="site-nav"
        aria-label={menuOpen?'Close navigation':'Open navigation'} onclick={()=>menuOpen=!menuOpen}>
        {#if menuOpen}<X size={22}/>{:else}<Menu size={22}/>{/if}
      </button>
    </div>
  </div>
</header>
<main id="main">
  <section id="home" aria-labelledby="name" class="hero">
    <Constellation {theme} paused={reduced||paused}/>
    <div class="inner">
      <div class="intro">
        <div class="location"><MapPin size={16} strokeWidth={2.3} aria-hidden="true"/>Greater Houston, TX</div>
        <h1 id="name">Reece DeAlmeida<span>.</span></h1>
        <p class="intro-line">Computer Engineering student at the University of Houston</p>
        <p class="intro-copy">I build flight computers and test hardware in the field. I’m on the AIAA rocketry team at UH.</p>
        <div class="actions">
          <a href="#projects" class="primary">View projects</a>
          <a href={asset(resume)} class="secondary" download>Download resume</a>
          <a href="#contact" class="secondary">Get in touch</a>
        </div>
      </div>
    </div>
    <a class="scroll-hint" href="#about" aria-label="Scroll to About"><span></span></a>
    {#if !reduced}
      <button class="motion" aria-label={paused?'Play background animation':'Pause background animation'} title={paused?'Play animation':'Pause animation'} onclick={switchMotion}>
        {#if paused}<Play size={15}/>{:else}<Pause size={15}/>{/if}
      </button>
    {/if}
  </section>

  <section id="about" class="band" aria-labelledby="about-title">
    <div class="inner">
      <h2 id="about-title">About me<span>.</span></h2>
      <div class="about-grid">
        <div class="bio">
          <p>At nine, I took apart an old desktop and followed the wires to see how everything fit together. I still like tracing a problem from a line of code to a piece of hardware.</p>
          <p>In high school, I led avionics and simulations for two rocket teams and mentored younger students on launch prep. I also taught rocketry to more than 1,500 elementary students at STEAM events, and built small ESP32 drones with friends. Now I’m interested in how embedded systems collect data and respond to it in flight.</p>
          <p>I study Computer Engineering at the University of Houston, where I’m a member of IEEE and of AIAA, on its rocketry team. I expect to graduate in spring 2029.</p>
        </div>
        <dl>
          {#each skills as group}
            <div><dt>{group.name}</dt><dd>{group.tools}</dd></div>
          {/each}
        </dl>
      </div>
    </div>
  </section>

  <section id="experience" class="band" aria-labelledby="experience-title">
    <div class="inner">
      <h2 id="experience-title">Experience<span>.</span></h2>
      <ol class="jobs">
        {#each experience as job}
          <li>
            <div class="period">{job.period}</div>
            <div class="job">
              <h3>{job.role}</h3><div class="org">{job.place}</div>
              <p>{job.note}</p>
            </div>
          </li>
        {/each}
      </ol>
      <h3 class="schools-title">Education</h3>
      <ul class="schools">
        {#each education as item}
          <li><div class="period">{item.period}</div><div><strong>{item.degree}</strong>{item.school}{#if item.groups}<div>{item.groups}</div>{/if}</div></li>
        {/each}
      </ul>
    </div>
  </section>

  <Projects paused={reduced||paused} />

  <section id="contact" class="band" aria-labelledby="contact-title">
    <div class="inner">
      <h2 id="contact-title">Get in touch<span>.</span></h2>
      <p>I’m looking for computer engineering internships in embedded systems, avionics and automation.</p>
      <div class="actions" style="justify-content:center">
        <a class="primary" href={linkedin} target="_blank" rel="noopener noreferrer">Message me on LinkedIn</a>
        <a class="secondary" href={profile} target="_blank" rel="noopener noreferrer">Find me on GitHub</a>
        <a class="secondary" href={asset(resume)} download>Download resume</a>
      </div>
      <p class="open-source">My open source and hobby work is under <a href={openSource} target="_blank" rel="noopener noreferrer">ShookEagle</a>.</p>
    </div>
  </section>
</main>
<footer><div class="inner">
  <span>© {new Date().getFullYear()} Reece DeAlmeida</span>
  <a href="#home">Back to top</a>
</div></footer>
