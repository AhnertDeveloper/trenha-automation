<script>
  import Scene from './Scene.svelte';
  import { span, typed } from './timeline.js';

  // ═══════════════════════════════════════════════════════
  //  CENA 01 · browser_navigate — chamada → aba da sessão →
  //  url → carga → snapshot com refs → retorno no level.
  // ═══════════════════════════════════════════════════════

  const URL = 'https://app.cliente.com';
  const CALL = `browser_navigate({ url: "${URL}", level: "summary" })`;
  const LEVELS = ['minimal', 'summary', 'full'];
  const NODES = [
    { ref: 'e1', role: 'banner', name: '', w: 100 },
    { ref: 'e4', role: 'heading', name: '"Painel"', w: 70 },
    { ref: 'e7', role: 'textbox', name: '"E-mail"', w: 85 },
    { ref: 'e8', role: 'textbox', name: '"Senha"', w: 85 },
    { ref: 'e9', role: 'button', name: '"Entrar"', w: 45 },
  ];

  const T = { call: 0, tab: 1500, url: 1900, load: 3000, nodes: 3700, ret: 5600, end: 9400 };
  const GAP = 320;
  const ARRIVALS = [T.call, T.tab, T.url, ...NODES.map((_, i) => T.nodes + i * GAP), T.ret];
</script>

<Scene end={T.end} rest={T.ret + 1200} arrivals={ARRIVALS}>
  {#snippet children(t)}
    {@const load = span(t, T.load, T.nodes)}
    {@const levelIdx = t < T.ret + 1200 ? 1 : Math.floor((t - T.ret - 1200) / 900) % 3}
    {@const chars = [640, 1840, 4920][levelIdx]}

    <div class="scn-call" class:is-done={t >= T.tab} data-station="0">
      <span class="scn-label">tools/call</span>
      <code>{typed(CALL, t, T.call, T.tab - 200)}<span class="scn-caret"></span></code>
    </div>

    <div class="scn-panel" class:is-open={t >= T.tab}>
      <div class="nav-tabs" data-station="1">
        <span class="nav-tab">aba do usuário</span>
        <span class="nav-tab is-session">aba da sessão</span>
      </div>
      <div class="scn-bar" data-station="2">
        <span class="scn-label">url</span>
        <span class="scn-bar-val">{typed(URL, t, T.url, T.load - 100)}</span>
      </div>
      <div class="scn-progress"><span style:transform={`scaleX(${load})`} class:is-done={load >= 1}></span></div>
      <div class="scn-rows">
        {#each NODES as node, i}
          <div class="scn-row" class:is-in={t >= ARRIVALS[3 + i]} style:width={`${node.w}%`} data-station={3 + i}>
            <span class="scn-chip">{node.ref}</span>
            <span>{node.role} <em>{node.name}</em></span>
          </div>
        {/each}
      </div>
    </div>

    <div class="scn-out" class:is-in={t >= T.ret} data-station={3 + NODES.length}>
      <div class="scn-line">
        <span class="scn-label">level</span>
        {#each LEVELS as lv, i}
          <span class="scn-pill" class:is-active={i === levelIdx}>{lv}</span>
        {/each}
      </div>
      <div class="scn-line">
        <span class="scn-label">snapshot</span>
        <span class="scn-meter"><span style:transform={`scaleX(${chars / 12000})`}></span></span>
        <span class="scn-small">{chars.toLocaleString('pt-BR')} / maxChars 12.000</span>
      </div>
    </div>
  {/snippet}
</Scene>
