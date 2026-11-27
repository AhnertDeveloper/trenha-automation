<script>
  import { about } from '../data.js';
  import Reveal from './Reveal.svelte';
</script>

<section id="sobre" class="section">
  <div class="container">
    <div class="about-grid">
      <div class="about-body">
        <Reveal>
          <header class="section-head" style="margin-bottom:1.6rem;">
            <span class="kicker">{about.kicker}</span>
            <h2 class="section-title">{@html about.title}</h2>
          </header>
        </Reveal>

        <Reveal delay="140">
          <p>{about.body[0]}</p>
          <p>{about.body[1]}</p>
        </Reveal>

        <Reveal delay="260">
          <div class="about-focus">
            <span class="about-focus-label">foco</span>
            {#each about.focus as item}
              <span class="tag">{item}</span>
            {/each}
          </div>
        </Reveal>
      </div>

      <Reveal delay="200">
        <aside class="about-panel">
          <div class="about-panel-bar">
            <span class="dot"></span><span class="dot"></span><span class="dot"></span>
            <span class="about-panel-title">~/ahnert · whoami</span>
          </div>

          <div class="stat-grid">
            {#each about.stats as stat}
              <div class="stat-card">
                <div class="value">{stat.value}</div>
                <div class="label">{stat.label}</div>
              </div>
            {/each}
          </div>

          <div class="about-values">
            {#each about.values as value}
              <article class="value-card">
                <span class="icon">{value.icon}</span>
                <div>
                  <strong>{value.title}</strong>
                  <p>{value.text}</p>
                </div>
              </article>
            {/each}
          </div>
        </aside>
      </Reveal>
    </div>
  </div>
</section>
