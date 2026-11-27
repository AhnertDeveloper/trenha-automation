<script>
  import { onMount } from 'svelte';
  import Header from './lib/Header.svelte';
  import About from './lib/About.svelte';
  import Services from './lib/Services.svelte';
  import Portfolio from './lib/Portfolio.svelte';
  import CTASection from './lib/CTASection.svelte';
  import Footer from './lib/Footer.svelte';
  import Intro from './lib/Intro.svelte';

  // Carregamento sob demanda: o Three.js vai para um chunk async,
  // evitando bloquear o primeiro paint da página.
  let Scrollytelling = $state(null);
  let BottomBackdrop = $state(null);
  let McpDemos = $state(null);
  let introDone = $state(false);

  onMount(() => {
    import('./lib/Scrollytelling.svelte').then((m) => { Scrollytelling = m.default; });
    import('./lib/BottomBackdrop.svelte').then((m) => { BottomBackdrop = m.default; });
    import('./lib/McpDemos.svelte').then((m) => { McpDemos = m.default; });
  });
</script>

{#if !introDone}
  <Intro ready={!!Scrollytelling && !!BottomBackdrop} ondone={() => { introDone = true; }} />
{/if}

<div id="app">
  {#if BottomBackdrop}
    <BottomBackdrop />
  {/if}
  <Header />
  <main>
    {#if Scrollytelling}
      <Scrollytelling />
    {/if}
    <About />
    <Services />
    {#if McpDemos}
      <McpDemos />
    {/if}
    <Portfolio />
    <CTASection />
  </main>
  <Footer />
</div>
