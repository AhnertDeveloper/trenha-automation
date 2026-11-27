<script>
  import Scene from './Scene.svelte';
  import { span, typed } from './timeline.js';

  // ═══════════════════════════════════════════════════════
  //  CENA 05 · play_music — query vai para a busca do
  //  YouTube, os resultados chegam e o de posição index toca.
  // ═══════════════════════════════════════════════════════

  const QUERY = 'música de foco';
  const CALL = `play_music({ query: "${QUERY}", index: 1 })`;
  const RESULTS = [
    { title: 'Lo-fi para foco profundo', dur: '1:02:14' },
    { title: 'Ambient para concentração', dur: '48:30' },
    { title: 'Piano calmo para estudar', dur: '2:10:05' },
  ];

  const T = { call: 0, search: 1500, results: 2700, pick: 3900, play: 4500, end: 9600 };
  const GAP = 280;
  const ARRIVALS = [T.call, T.search, ...RESULTS.map((_, i) => T.results + i * GAP), T.play];
  const LENGTH = 3734; // 1:02:14 em segundos

  const clock = (s) => {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = Math.floor(s % 60);
    return `${h}:${String(m).padStart(2, '0')}:${String(x).padStart(2, '0')}`;
  };
</script>

<Scene end={T.end} rest={T.play + 2000} arrivals={ARRIVALS}>
  {#snippet children(t)}
    {@const elapsed = Math.max(0, (t - T.play) / 1000) * 9}

    <div class="scn-call" class:is-done={t >= T.search} data-station="0">
      <span class="scn-label">tools/call</span>
      <code>{typed(CALL, t, T.call, T.search - 200)}<span class="scn-caret"></span></code>
    </div>

    <div class="scn-panel is-open">
      <div class="scn-bar" data-station="1">
        <span class="scn-label">youtube · busca</span>
        <span class="scn-bar-val">{typed(QUERY, t, T.search, T.results - 300)}</span>
      </div>
      <div class="scn-progress"><span style:transform={`scaleX(${span(t, T.results - 300, T.results)})`} class:is-done={t >= T.results}></span></div>
      <div class="scn-rows">
        {#each RESULTS as r, i}
          <div class="scn-row scn-reveal music-result" class:is-in={t >= ARRIVALS[2 + i]} class:is-picked={i === 0 && t >= T.pick} data-station={2 + i}>
            <span class="scn-chip">{i + 1}</span>
            <span class="music-thumb"></span>
            <span class="scn-trunc">{r.title}</span>
            <span class="scn-dim scn-push">{r.dur}</span>
          </div>
        {/each}
      </div>
    </div>

    <div class="scn-out scn-reveal" class:is-in={t >= T.play} data-station={2 + RESULTS.length}>
      <div class="scn-line">
        <span class="music-eq" class:is-playing={t >= T.play}>
          {#each Array(5) as _, i}<span style:animation-delay={`${i * -0.17}s`}></span>{/each}
        </span>
        <span class="scn-label">tocando</span>
        <span class="scn-bar-val scn-trunc">{RESULTS[0].title}</span>
        <span class="scn-small scn-push">index 1</span>
      </div>
      <div class="scn-line">
        <span class="scn-meter"><span style:transform={`scaleX(${elapsed / LENGTH})`}></span></span>
        <span class="scn-small">{clock(elapsed)} / {RESULTS[0].dur}</span>
      </div>
    </div>
  {/snippet}
</Scene>
