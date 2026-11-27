<script>
  import { services } from '../data.js';
  import Reveal from './Reveal.svelte';
</script>

{#snippet serviceIcon(kind)}
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
    {#if kind === 'mcp'}
      <circle cx="12" cy="12" r="3" /><circle cx="4" cy="6" r="2" /><circle cx="20" cy="6" r="2" /><circle cx="4" cy="18" r="2" /><circle cx="20" cy="18" r="2" />
      <path d="M6 7l3.5 3M18 7l-3.5 3M6 17l3.5-3M18 17l-3.5-3" />
    {:else if kind === 'agent'}
      <rect x="3" y="4" width="18" height="16" rx="2" /><path d="M7 9l3 3-3 3M12 15h5" />
    {:else if kind === 'erp'}
      <ellipse cx="12" cy="5" rx="7" ry="2.5" /><path d="M5 5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5V5" /><path d="M5 11v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
    {:else}
      <rect x="7" y="2" width="10" height="20" rx="2" /><path d="M10 18h4M10 7h4M10 11h4" />
    {/if}
  </svg>
{/snippet}

<section id="servicos" class="section">
  <div class="container">
    <Reveal>
      <header class="section-head">
        <span class="kicker">{services.kicker}</span>
        <h2 class="section-title">{@html services.title}</h2>
        <p class="section-subtitle">{services.subtitle}</p>
      </header>
    </Reveal>

    <div class="services-grid">
      {#each services.items as service, i}
        <Reveal variant="approach" delay={140 + i * 110}>
          <article class="service-card service-card--{service.accent}">
            <span class="service-number" aria-hidden="true">{service.number}</span>
            <span class="service-icon" aria-hidden="true">{@render serviceIcon(service.icon)}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
            <ul class="service-points">
              {#each service.points as point}
                <li>{point}</li>
              {/each}
            </ul>
            <div class="service-tags">
              {#each service.tags as tag}
                <span class="tag">{tag}</span>
              {/each}
            </div>
          </article>
        </Reveal>
      {/each}
    </div>
  </div>
</section>
