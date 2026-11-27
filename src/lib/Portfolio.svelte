<script>
  import { portfolio } from '../data.js';
  import Reveal from './Reveal.svelte';
  import ProjectVisual from './ProjectVisual.svelte';
</script>

{#snippet projectCard(project)}
  <div class="project-visual" aria-hidden="true"><ProjectVisual kind={project.visual} /></div>
  <div class="project-body">
    <span class="project-status">{project.status}</span>
    <h3>{project.title}</h3>
    <p>{project.desc}</p>
    <div class="service-tags">
      {#each project.tags as tag}
        <span class="tag">{tag}</span>
      {/each}
    </div>
  </div>
{/snippet}

<section id="portfolio" class="section">
  <div class="container">
    <Reveal>
      <header class="section-head">
        <span class="kicker">{portfolio.kicker}</span>
        <h2 class="section-title">{@html portfolio.title}</h2>
        <p class="section-subtitle">{portfolio.subtitle}</p>
      </header>
    </Reveal>

    <div class="portfolio-grid">
      {#each portfolio.items as project, i}
        <Reveal variant="explode" delay={140 + i * 120}>
          {#if project.link && project.link !== '#'}
            <a class="project-card" href={project.link}>
              {@render projectCard(project)}
            </a>
          {:else}
            <article class="project-card project-card--static" aria-label={project.title}>
              {@render projectCard(project)}
            </article>
          {/if}
        </Reveal>
      {/each}
    </div>
  </div>
</section>
