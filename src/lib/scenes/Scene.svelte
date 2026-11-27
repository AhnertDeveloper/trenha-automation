<script>
  import { onMount } from 'svelte';

  // ═══════════════════════════════════════════════════════
  //  CENA BASE — linha do tempo em loop + linha de energia.
  //  Cada filho com data-station="n" vira uma estação do
  //  trilho; a energia chega na estação n em arrivals[n].
  // ═══════════════════════════════════════════════════════

  let { end, rest, arrivals, children } = $props();

  let t = $state(0);
  let scene;
  let geo = $state({ w: 1, h: 1, rail: 10, pts: [] });

  const span = (a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

  // posição da cabeça da energia no trilho, interpolando entre estações
  const headY = $derived.by(() => {
    const p = geo.pts;
    if (!p.length) return 0;
    for (let i = 0; i < p.length - 1; i++) {
      if (t < arrivals[i + 1]) return p[i].y + (p[i + 1].y - p[i].y) * span(arrivals[i], arrivals[i + 1]);
    }
    return p[p.length - 1].y;
  });

  function measure() {
    if (!scene) return;
    const r = scene.getBoundingClientRect();
    if (!r.width) return;
    const pts = Array.from(scene.querySelectorAll('[data-station]'))
      .sort((a, b) => a.dataset.station - b.dataset.station)
      .map((el) => {
        const b = el.getBoundingClientRect();
        return { y: b.top - r.top + Math.min(b.height / 2, r.width * 0.05), x: b.left - r.left };
      });
    geo = { w: r.width, h: r.height, rail: Math.max(8, r.width * 0.045), pts };
  }

  onMount(() => {
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(scene);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      t = rest;
      return () => ro.disconnect();
    }
    const start = performance.now();
    const id = setInterval(() => { t = (performance.now() - start) % end; }, 40);
    return () => { clearInterval(id); ro.disconnect(); };
  });
</script>

<div class="scn" bind:this={scene}>
  <svg class="scn-energy" viewBox={`0 0 ${geo.w} ${geo.h}`} preserveAspectRatio="none">
    {#if geo.pts.length}
      {@const first = geo.pts[0].y}
      {@const last = geo.pts[geo.pts.length - 1].y}
      <line class="scn-wire" x1={geo.rail} y1={first} x2={geo.rail} y2={last} />
      {#each geo.pts as p, i}
        <line class="scn-wire" x1={geo.rail} y1={p.y} x2={p.x - 3} y2={p.y} />
        {#if t >= arrivals[i]}
          <line class="scn-flow scn-flow-branch" x1={geo.rail} y1={p.y} x2={p.x - 3} y2={p.y} />
          <circle class="scn-joint" cx={geo.rail} cy={p.y} r="2.6" />
        {/if}
      {/each}
      <line class="scn-flow" x1={geo.rail} y1={first} x2={geo.rail} y2={headY} />
      <circle class="scn-head-halo" cx={geo.rail} cy={headY} r="9" />
      <circle class="scn-head" cx={geo.rail} cy={headY} r="3.4" />
    {/if}
  </svg>

  {@render children(t)}
</div>
