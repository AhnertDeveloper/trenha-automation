<script>
  import { footer, socials, site } from '../data.js';
  import Reveal from './Reveal.svelte';
</script>

<footer class="site-footer">
  <Reveal>
    <div class="footer-inner">
      <div class="footer-left">
        <span class="logo-line">{site.name.toUpperCase()}</span>
        <span class="tagline">{footer.tagline}</span>
      </div>

      <nav class="footer-social" aria-label="Redes sociais">
        {#each socials as social}
          <a class="social-link" href={social.href}>{social.label}</a>
        {/each}
      </nav>

      <span class="footer-note">{footer.note}</span>
    </div>
  </Reveal>
</footer>
