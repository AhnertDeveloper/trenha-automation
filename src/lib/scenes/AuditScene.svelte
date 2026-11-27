<script>
  import Scene from './Scene.svelte';
  import { span, typed } from './timeline.js';

  // ═══════════════════════════════════════════════════════
  //  CENA 04 · browser_audit — um feixe varre a página e
  //  cada verificação acende; no fim, as métricas Web Vitals.
  // ═══════════════════════════════════════════════════════

  const CALL = 'browser_audit({})';
  const CHECKS = [
    { label: 'console', detail: 'TypeError em app.js:212', n: 2 },
    { label: 'rede 4xx/5xx', detail: 'GET /api/perfil → 404', n: 1 },
    { label: 'imagens quebradas', detail: '', n: 0 },
    { label: 'sem rótulo · sem alt', detail: 'input#busca, img.logo', n: 3 },
    { label: 'contraste WCAG AA', detail: '.btn-ghost 3,1:1', n: 2 },
    { label: 'IDs duplicados', detail: '', n: 0 },
    { label: 'lang · title · h1', detail: 'pt-BR · ok · 1', n: 0 },
  ];
  const METRICS = [
    { k: 'LCP', v: 1.8, f: (x) => `${x.toFixed(1).replace('.', ',')} s` },
    { k: 'CLS', v: 0.02, f: (x) => x.toFixed(2).replace('.', ',') },
    { k: 'FCP', v: 0.9, f: (x) => `${x.toFixed(1).replace('.', ',')} s` },
    { k: 'TTFB', v: 120, f: (x) => `${Math.round(x)} ms` },
    { k: 'peso', v: 1.2, f: (x) => `${x.toFixed(1).replace('.', ',')} MB` },
  ];

  const T = { call: 0, scan: 1000, checks: 1300, out: 4300, end: 9000 };
  const GAP = 360;
  const ARRIVALS = [T.call, ...CHECKS.map((_, i) => T.checks + i * GAP), T.out];
</script>

<Scene end={T.end} rest={T.out + 1500} arrivals={ARRIVALS}>
  {#snippet children(t)}
    {@const scan = span(t, T.scan, T.out)}
    {@const count = span(t, T.out, T.out + 1200)}

    <div class="scn-call" class:is-done={t >= T.scan} data-station="0">
      <span class="scn-label">tools/call</span>
      <code>{typed(CALL, t, T.call, T.scan - 200)}<span class="scn-caret"></span></code>
    </div>

    <div class="scn-panel is-open audit-panel">
      {#if scan > 0 && scan < 1}<span class="audit-beam" style:top={`${scan * 100}%`}></span>{/if}
      <div class="scn-panel-head">
        <span class="scn-label">página atual</span>
        <span class="scn-bar-val">app.cliente.com</span>
      </div>
      <div class="scn-rows">
        {#each CHECKS as c, i}
          <div class="scn-row scn-reveal" class:is-in={t >= ARRIVALS[1 + i]} class:is-ok={c.n === 0} class:is-warn={c.n > 0} data-station={1 + i}>
            <span class="scn-chip">{c.n === 0 ? '✓' : c.n}</span>
            <span>{c.label}</span>
            <span class="scn-dim scn-push scn-trunc">{c.detail}</span>
          </div>
        {/each}
      </div>
    </div>

    <div class="scn-out scn-reveal" class:is-in={t >= T.out} data-station={1 + CHECKS.length}>
      <div class="audit-metrics">
        {#each METRICS as m}
          <span class="audit-metric">
            <span class="scn-label">{m.k}</span>
            <strong>{m.f(m.v * count)}</strong>
          </span>
        {/each}
      </div>
    </div>
  {/snippet}
</Scene>
