<script lang="ts">
  import '@fontsource-variable/outfit';
  import '@fontsource-variable/dm-sans';
  import { onMount } from 'svelte';
  import { asset } from '$app/paths';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import Mail from '@lucide/svelte/icons/mail';
  import Linkedin from '@lucide/svelte/icons/linkedin';
  import Instagram from '@lucide/svelte/icons/instagram';
  import Sun from '@lucide/svelte/icons/sun';
  import Moon from '@lucide/svelte/icons/moon';
  import Menu from '@lucide/svelte/icons/menu';
  import X from '@lucide/svelte/icons/x';
  import FileText from '@lucide/svelte/icons/file-text';
  import Pause from '@lucide/svelte/icons/pause';
  import Play from '@lucide/svelte/icons/play';
  import Copy from '@lucide/svelte/icons/copy';
  import Check from '@lucide/svelte/icons/check';
  import Projects from '$lib/Projects.svelte';
  import Constellation from '$lib/Constellation.svelte';
  import { contact, sections, experience, skills, type Section } from '$lib/portfolio';
  import './style.css';

  const socials = [
    { name: 'Email', icon: Mail, href:'mailto:'+contact.email },
    { name: 'LinkedIn', icon: Linkedin, href:contact.linkedin },
    { name: 'Instagram', icon: Instagram, href:contact.instagram }
  ];

  let theme = $state<'dark'|'light'>('dark');
  let menuOpen = $state(false);
  let menuButton: HTMLButtonElement;
  let current = $state<Section>('Home');
  let paused = $state(false);
  let reduced = $state(false);
  let copyStatus = $state('');
  let copyTimeout: ReturnType<typeof setTimeout>;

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
  async function copyEmail() {
    clearTimeout(copyTimeout);
    try {
      await navigator.clipboard.writeText(contact.email);
      copyStatus = 'Copied';
    } catch {
      const email = document.getElementById('email');
      const selection = window.getSelection();
      if(email && selection) {
        selection.removeAllRanges();
        const range = document.createRange();
        range.selectNodeContents(email);
        selection.addRange(range);
      }
      copyStatus = 'Email selected. Use Copy to save it.';
    }
    copyTimeout = setTimeout(()=>copyStatus='',3000);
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
      clearTimeout(copyTimeout);
    };
  });
</script>

<svelte:head>
  <title>Reece DeAlmeida — Computer Engineering</title>
  <meta name="description" content="Reece DeAlmeida, incoming Computer Engineering student at the University of Houston. Projects in avionics, embedded Linux, ground systems and automation." />
  <meta name="theme-color" content={theme==='dark'?'#101113':'#faf9f6'} />
</svelte:head>
<svelte:window onkeydown={dismissMenu} onpointerdown={closeOutside} onfocusin={closeOutside}/>

{#snippet networks()}
  <div class="networks">
    {#each socials as social}
      <a href={social.href} target={social.name==='Email'?undefined:'_blank'} rel="noopener noreferrer"
        aria-label={social.name} title={social.name}>
        <social.icon size={21} strokeWidth={1.75} aria-hidden="true"/>
      </a>
    {/each}
  </div>
{/snippet}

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
      <a class="cv" href={asset(contact.resume)} target="_blank" rel="noopener" aria-label="Open résumé PDF in a new tab"><FileText size={17} strokeWidth={1.8}/>Résumé</a>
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
        <p class="intro-line">Incoming Computer Engineering student</p>
        <p class="intro-copy">I build flight computers and tools for Linux servers. I’m starting at the University of Houston in spring 2027.</p>
        {@render networks()}
        <div class="actions">
          <a href="#projects" class="primary">View projects</a>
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
          <p>In high school, I led avionics and simulations for two rocket teams and mentored younger students on launch prep. Now I’m interested in how embedded systems collect data and respond to it in flight.</p>
          <p>I’m registered for Computer Engineering at the University of Houston and expect to graduate in spring 2029.</p>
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
    </div>
  </section>

  <Projects />

  <section id="contact" class="band" aria-labelledby="contact-title">
    <div class="inner">
      <h2 id="contact-title">Get in touch<span>.</span></h2>
      <p>I’m looking for computer engineering internships in embedded systems, avionics and automation.</p>
      <div class="email-row">
        <a id="email" href={'mailto:'+contact.email}>{contact.email}</a>
        <button type="button" aria-label="Copy email address" title="Copy email" onclick={copyEmail}>
          {#if copyStatus==='Copied'}<Check size={19}/>{:else}<Copy size={19}/>{/if}
        </button>
        <small role="status">{copyStatus}</small>
      </div>
      {@render networks()}
    </div>
  </section>
</main>
<footer><div class="inner">
  <span>© {new Date().getFullYear()} Reece DeAlmeida</span>
  <a href="#home">Back to top</a>
</div></footer>
