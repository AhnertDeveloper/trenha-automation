<script>
  import { site, nav } from '../data.js';

  let isScrolled = $state(false);

  $effect(() => {
    const onScroll = () => {
      isScrolled = window.scrollY > 24;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<header class="site-header {isScrolled ? 'is-scrolled' : ''}">
  <div class="header-inner">
    <a class="logo" href="#top" aria-label="Trenha">
      <span class="mark">{site.name[0]}</span>
      <span>{site.name}</span>
    </a>

    <nav class="site-nav" aria-label="Navegação principal">
      {#each nav as link}
        <a class="nav-link" href={link.href}>{link.label}</a>
      {/each}
      <a class="nav-cta" href="#contato">Falar comigo</a>
    </nav>
  </div>
</header>
