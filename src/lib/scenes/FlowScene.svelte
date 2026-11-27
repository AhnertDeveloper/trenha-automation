<script>
  import Scene from './Scene.svelte';
  import { typed } from './timeline.js';

  // ═══════════════════════════════════════════════════════
  //  CENA 02 · browser_flow — start grava os passos, stop
  //  troca textos por params, run repete sem o modelo e
  //  export vira teste em Playwright.
  // ═══════════════════════════════════════════════════════

  const NAME = 'login-admin';
  const STEPS = [
    { tool: 'navigate', arg: 'url', val: '"https://app.cliente.com"' },
    { tool: 'type', arg: 'ref e7', val: '"Maria"', param: '{cliente}' },
    { tool: 'type', arg: 'ref e8', val: '"••••••"', param: '{senha}' },
    { tool: 'click', arg: 'ref e9', val: '"Entrar"' },
  ];

  const T = { start: 0, rec: 1400, stop: 3600, run: 4900, exp: 6900, end: 10400 };
  const GAP = 500;
  const RUN_GAP = 260;
  const ARRIVALS = [T.start, ...STEPS.map((_, i) => T.rec + 200 + i * GAP), T.stop, T.run, T.exp];

  const CALLS = [
    [T.start, `browser_flow({ action: "start", name: "${NAME}" })`],
    [T.stop, `browser_flow({ action: "stop", params: { cliente: "Maria" } })`],
    [T.run, `browser_flow({ action: "run", name: "${NAME}" })`],
    [T.exp, `browser_flow({ action: "export", name: "${NAME}", format: "playwright" })`],
  ];
  const callAt = (t) => CALLS.findLast(([at]) => t >= at);
</script>

<Scene end={T.end} rest={T.exp + 1400} arrivals={ARRIVALS}>
  {#snippet children(t)}
    {@const [callStart, call] = callAt(t)}
    {@const mode = t >= T.run ? 'run' : t >= T.stop ? 'saved' : 'rec'}

    <div class="scn-call" class:is-done={t - callStart > 1100} data-station="0">
      <span class="scn-label">tools/call</span>
      <code>{typed(call, t, callStart, callStart + 1000)}<span class="scn-caret"></span></code>
    </div>

    <div class="scn-panel is-open">
      <div class="scn-panel-head">
        <span class="flow-state flow-state-{mode}"></span>
        <span class="scn-label">fluxo</span>
        <span class="scn-bar-val">{NAME}</span>
        <span class="scn-small scn-push">{mode === 'rec' ? 'gravando' : mode === 'saved' ? 'salvo' : t >= T.exp ? 'exportado' : 'repetindo'}</span>
      </div>
      <div class="scn-rows">
        {#each STEPS as step, i}
          {@const ran = t >= T.run + 200 + i * RUN_GAP}
          <div class="scn-row scn-reveal" class:is-in={t >= ARRIVALS[1 + i]} class:is-ok={ran} data-station={1 + i}>
            <span class="scn-chip">{i + 1}</span>
            <span>{step.tool} <span class="scn-dim">{step.arg}</span>
              <em class:is-param={step.param && t >= T.stop}>{step.param && t >= T.stop ? step.param : step.val}</em></span>
            {#if ran}<span class="scn-check scn-push">✓</span>{/if}
          </div>
        {/each}
      </div>
    </div>

    <div class="scn-out">
      <div class="scn-line scn-reveal" class:is-in={t >= T.stop} data-station={1 + STEPS.length}>
        <span class="scn-label">params</span>
        <span class="scn-pill is-active">cliente</span>
        <span class="scn-pill is-active">senha</span>
      </div>
      <div class="scn-line scn-reveal" class:is-in={t >= T.run} data-station={2 + STEPS.length}>
        <span class="scn-label">run</span>
        <span class="scn-meter"><span style:transform={`scaleX(${Math.min(1, Math.max(0, (t - T.run - 200) / (RUN_GAP * STEPS.length)))})`}></span></span>
        <span class="scn-small">0 tokens do modelo</span>
      </div>
      <div class="scn-line scn-reveal" class:is-in={t >= T.exp} data-station={3 + STEPS.length}>
        <span class="scn-label">export</span>
        <code class="scn-code">{typed("await page.getByRole('button', { name: 'Entrar' }).click();", t, T.exp + 300, T.exp + 1600)}</code>
      </div>
    </div>
  {/snippet}
</Scene>
