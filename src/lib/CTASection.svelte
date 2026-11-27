<script>
  import { cta } from '../data.js';
  import MatrixRain from './MatrixRain.svelte';
  import Reveal from './Reveal.svelte';
</script>

<section id="contato" class="section">
  <div class="container">
    <Reveal variant="build">
      <div class="cta-panel">
        <div aria-hidden="true" style="position:absolute;inset:0;z-index:0;opacity:0.28;">
          <MatrixRain opacity={0.5} speed={0.72} density={18} fontSize={13} />
        </div>

        <div style="position:relative;z-index:1;">
          <span class="kicker" style="justify-content:center;display:inline-flex;">{cta.kicker}</span>
          <h2>{@html cta.title}</h2>
          <p>{cta.body}</p>
          <div class="cta-buttons">
            <a class="btn btn-primary" href={cta.primary.href}>{cta.primary.label}</a>
            <a class="btn btn-ghost" href={cta.secondary.href} target="_blank" rel="noreferrer">
              {cta.secondary.label} →
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  </div>
</section>
