<script>
  import Scene from './Scene.svelte';
  import { span, typed } from './timeline.js';

  // ═══════════════════════════════════════════════════════
  //  CENA 03 · browser_batch — vários steps numa chamada,
  //  sem snapshot entre eles, settleMs entre passos e
  //  screenshot no fim.
  // ═══════════════════════════════════════════════════════

  const CALL = 'browser_batch({ steps: [ … 5 ], settleMs: 80, screenshot: true })';
  const STEPS = [
    { tool: 'click', args: 'ref: "e12"', ms: 90 },
    { tool: 'type', args: 'ref: "e7", text: "Maria"', ms: 160 },
    { tool: 'drag', args: 'startRef: "e3", endRef: "e9"', ms: 240 },
    { tool: 'key', args: 'key: "Enter"', ms: 60 },
    { tool: 'wait', args: 'ms: 200', ms: 200 },
  ];

  const T = { call: 0, steps: 1700, out: 4400, shot: 5200, end: 9200 };
  const GAP = 420;
  const ARRIVALS = [T.call, ...STEPS.map((_, i) => T.steps + i * GAP), T.out, T.shot];
  const TOTAL = STEPS.reduce((s, x) => s + x.ms + 80, 0);
</script>

<Scene end={T.end} rest={T.shot + 1200} arrivals={ARRIVALS}>
  {#snippet children(t)}
    <div class="scn-call" class:is-done={t >= T.steps - 200} data-station="0">
      <span class="scn-label">tools/call</span>
      <code>{typed(CALL, t, T.call, T.steps - 300)}<span class="scn-caret"></span></code>
    </div>

    <div class="scn-panel is-open">
      <div class="scn-panel-head">
        <span class="scn-label">steps</span>
        <span class="scn-small scn-push">sem snapshot entre passos</span>
      </div>
      <div class="scn-rows">
        {#each STEPS as step, i}
          {@const p = span(t, ARRIVALS[1 + i], ARRIVALS[1 + i] + GAP - 60)}
          <div class="scn-row scn-reveal" class:is-in={p > 0} class:is-ok={p >= 1} data-station={1 + i}>
            <span class="scn-chip">{step.tool}</span>
            <span class="scn-dim scn-trunc">{step.args}</span>
            <span class="batch-lane scn-push"><span style:transform={`scaleX(${p})`}></span></span>
            <span class="scn-small batch-ms">{step.ms}ms</span>
          </div>
        {/each}
      </div>
    </div>

    <div class="scn-out">
      <div class="scn-line scn-reveal" class:is-in={t >= T.out} data-station={1 + STEPS.length}>
        <span class="scn-label">chamadas</span>
        <span class="batch-compare">
          {#each STEPS as _, i}<span class="batch-seg is-old"></span>{/each}
        </span>
        <span class="scn-small">5 → 1</span>
        <span class="batch-compare">
          <span class="batch-seg is-new"></span>
        </span>
        <span class="scn-small scn-push">{TOTAL} ms</span>
      </div>
      <div class="scn-line scn-reveal" class:is-in={t >= T.shot} data-station={2 + STEPS.length}>
        <span class="scn-label">screenshot</span>
        <span class="batch-shot" class:is-in={t >= T.shot + 300}>
          <span></span><span></span><span></span>
        </span>
        <span class="scn-small">5/5 passos · sem erros</span>
      </div>
    </div>
  {/snippet}
</Scene>
