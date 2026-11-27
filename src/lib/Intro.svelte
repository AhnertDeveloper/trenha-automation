<script>
  // Abertura: digita "trenha-automation", a linha de energia corre sob o nome,
  // se recolhe no centro e acende o portal (núcleo MCP), que se abre revelando o túnel 3D.
  // Também serve de loading: o portal só abre quando `ready` (cena 3D carregada) for true.
  import { onMount } from 'svelte';

  let { ready = false, ondone } = $props();

  const word = 'trenha-automation';
  const nodes = [
    { label: 'client', angle: -90 },
    { label: 'host', angle: -18 },
    { label: 'prompts', angle: 54 },
    { label: 'resources', angle: 126 },
    { label: 'tools', angle: 198 },
  ];

  let typed = $state('');
  let phase = $state('type'); // type → beam → core → open
  let coreShown = $state(false);
  let timers = [];

  const later = (fn, ms) => timers.push(setTimeout(fn, ms));

  function finish() {
    timers.forEach(clearTimeout);
    timers = [];
    document.documentElement.style.overflow = '';
    ondone?.();
  }

  function open() {
    if (phase === 'open') return;
    phase = 'open';
    later(finish, 1100);
  }

  let started = false;

  // digitação com duração fixa de 1,5s; cada letra agenda a próxima, então um travamento
  // do navegador atrasa a digitação em vez de despejar várias letras de uma vez
  function startTyping() {
    if (started) return;
    started = true;
    const step = 1500 / word.length;
    const typeNext = (i) => {
      typed = word.slice(0, i);
      if (i < word.length) { later(() => typeNext(i + 1), step); return; }
      later(() => { phase = 'beam'; }, 250);
      later(() => { phase = 'core'; }, 1150);
      later(() => { coreShown = true; }, 2300);
    };
    later(() => typeNext(1), step);
  }

  // só digita depois que a cena 3D carregou (o carregamento trava a página); até lá o cursor pisca
  $effect(() => {
    if (ready) later(startTyping, 400);
  });

  $effect(() => {
    if (coreShown) later(open, 500);
  });

  onMount(() => {
    // roda a cada carregamento (F5 inclusive); só pula para quem pediu menos movimento no sistema
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finish(); return; }

    document.documentElement.style.overflow = 'hidden';
    later(startTyping, 4000); // limite: se o 3D demorar, digita assim mesmo

    return () => timers.forEach(clearTimeout);
  });
</script>

<div
  class="intro phase-{phase}"
  role="presentation"
  onclick={open}
  onkeydown={open}
>
  <div class="intro-word">
    <span class="intro-prompt">›</span>
    <span class="intro-text">{typed}</span><span class="intro-caret"></span>
    <span class="intro-beam"></span>
  </div>

  <svg class="intro-core" viewBox="-160 -160 320 320" aria-hidden="true">
    <defs>
      <radialGradient id="intro-glow">
        <stop offset="0" stop-color="#bff8ff" stop-opacity="0.9" />
        <stop offset="0.35" stop-color="#59e3ff" stop-opacity="0.35" />
        <stop offset="1" stop-color="#59e3ff" stop-opacity="0" />
      </radialGradient>
    </defs>
    <circle class="core-glow" r="70" fill="url(#intro-glow)" />
    <circle class="core-ring" r="110" />
    <circle class="core-ring core-ring--inner" r="44" />
    <polygon class="core-gem" points="0,-34 32,-10 20,28 -20,28 -32,-10" />
    {#each nodes as node, i}
      {@const x = Math.cos((node.angle * Math.PI) / 180) * 110}
      {@const y = Math.sin((node.angle * Math.PI) / 180) * 110}
      <g class="core-node" style="--i:{i}">
        <line x1="0" y1="0" x2={x} y2={y} />
        <circle cx={x} cy={y} r="9" />
        <rect x={x - 3} y={y - 3} width="6" height="6" transform="rotate(45 {x} {y})" />
        <text x={x} y={y + (y < 0 ? -15 : 22)}>{node.label}</text>
      </g>
    {/each}
  </svg>

  <span class="intro-skip">clique para pular</span>
</div>

<style>
  @property --hole {
    syntax: '<length>';
    inherits: false;
    initial-value: 0px;
  }

  .intro {
    position: fixed;
    inset: 0;
    z-index: 9999;
    display: grid;
    place-items: center;
    background: radial-gradient(60% 60% at 50% 50%, #071219, #03060a 70%);
    color: var(--text);
    cursor: pointer;
    -webkit-mask-image: radial-gradient(circle at 50% 50%, transparent var(--hole), #000 calc(var(--hole) + 40px));
    mask-image: radial-gradient(circle at 50% 50%, transparent var(--hole), #000 calc(var(--hole) + 40px));
  }

  /* ── nome digitado + linha de energia ── */
  .intro-word {
    grid-area: 1 / 1;
    position: relative;
    font-family: var(--mono);
    font-size: clamp(1.4rem, 5vw, 3.2rem);
    font-weight: 700;
    letter-spacing: 0.02em;
    padding-bottom: 0.6rem;
    transition: opacity 0.45s, transform 0.6s cubic-bezier(0.7, 0, 0.3, 1), filter 0.6s;
  }

  .intro-prompt { color: var(--matrix); margin-right: 0.5ch; }
  .intro-text { text-shadow: 0 0 24px rgba(0, 255, 156, 0.35); }

  .intro-caret {
    display: inline-block;
    width: 0.55ch;
    height: 1em;
    margin-left: 0.1ch;
    vertical-align: -0.12em;
    background: var(--matrix);
    animation: caret 0.8s steps(1) infinite;
  }

  .intro-beam {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    border-radius: 2px;
    background: linear-gradient(90deg, transparent, var(--matrix) 20%, #bff8ff 50%, var(--cyan) 80%, transparent);
    box-shadow: 0 0 12px var(--matrix), 0 0 28px rgba(89, 227, 255, 0.6);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.75s cubic-bezier(0.65, 0, 0.35, 1);
  }

  .phase-beam .intro-beam { transform: scaleX(1); }
  .phase-beam .intro-caret,
  .phase-core .intro-caret,
  .phase-open .intro-caret { animation: none; opacity: 0; }

  /* a palavra some e a linha se recolhe num ponto no centro */
  .phase-core .intro-word,
  .phase-open .intro-word {
    opacity: 0;
    transform: scale(0.6);
    filter: blur(6px);
  }

  .phase-core .intro-beam,
  .phase-open .intro-beam {
    transform: scaleX(0);
    transform-origin: center;
    transition-duration: 0.45s;
  }

  /* ── portal / núcleo ── */
  .intro-core {
    grid-area: 1 / 1;
    width: min(78vmin, 440px);
    height: auto;
    overflow: visible;
    opacity: 0;
    pointer-events: none;
  }

  .phase-core .intro-core,
  .phase-open .intro-core { opacity: 1; }

  .core-glow { transform: scale(0); transform-origin: center; transform-box: fill-box; }
  .core-ring {
    fill: none;
    stroke: var(--cyan);
    stroke-width: 1.2;
    stroke-dasharray: 700;
    stroke-dashoffset: 700;
    filter: drop-shadow(0 0 6px var(--cyan));
  }
  .core-ring--inner { stroke: var(--matrix); stroke-dasharray: 280; stroke-dashoffset: 280; }
  .core-gem {
    fill: rgba(191, 248, 255, 0.14);
    stroke: #bff8ff;
    stroke-width: 1.2;
    transform: scale(0) rotate(-90deg);
    transform-origin: center;
    transform-box: fill-box;
  }
  .core-node { opacity: 0; }
  .core-node line { stroke: rgba(89, 227, 255, 0.35); stroke-width: 0.8; stroke-dasharray: 3 4; }
  .core-node circle { fill: rgba(0, 255, 156, 0.08); stroke: var(--matrix); stroke-width: 1; }
  .core-node rect { fill: var(--matrix); }
  .core-node text {
    font-family: var(--mono);
    font-size: 11px;
    fill: var(--text);
    text-anchor: middle;
  }

  .phase-core .core-glow,
  .phase-open .core-glow { animation: glow-in 0.5s 0.35s cubic-bezier(0.2, 1.4, 0.4, 1) both, pulse 1.6s 0.9s ease-in-out infinite; }
  .phase-core .core-ring,
  .phase-open .core-ring { animation: draw 0.9s 0.4s cubic-bezier(0.65, 0, 0.35, 1) forwards; }
  .phase-core .core-ring--inner,
  .phase-open .core-ring--inner { animation-delay: 0.3s; animation-duration: 0.6s; }
  .phase-core .core-gem,
  .phase-open .core-gem { animation: gem-in 0.7s 0.45s cubic-bezier(0.2, 1.3, 0.4, 1) forwards, spin 9s 1.2s linear infinite; }
  .phase-core .core-node,
  .phase-open .core-node { animation: node-in 0.45s calc(0.9s + var(--i) * 0.12s) both; }

  /* ── abertura: o portal cresce e abre um buraco na tela, revelando o túnel ── */
  .phase-open {
    animation: hole 1.05s cubic-bezier(0.7, 0, 0.2, 1) forwards;
    pointer-events: none;
  }
  .phase-open .intro-core {
    transition: transform 1.05s cubic-bezier(0.7, 0, 0.2, 1), opacity 0.6s 0.45s;
    transform: scale(5);
    opacity: 0;
  }
  .phase-open .intro-skip { opacity: 0; }

  .intro-skip {
    position: absolute;
    bottom: 1.6rem;
    left: 50%;
    transform: translateX(-50%);
    font-family: var(--mono);
    font-size: 0.7rem;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: var(--text-faint);
    transition: opacity 0.3s;
  }

  @keyframes caret { 50% { opacity: 0; } }
  @keyframes draw { to { stroke-dashoffset: 0; } }
  @keyframes glow-in { from { transform: scale(0); } to { transform: scale(1); } }
  @keyframes pulse { 50% { transform: scale(1.12); } }
  @keyframes gem-in { to { transform: scale(1) rotate(0deg); } }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  @keyframes node-in { from { opacity: 0; transform: scale(0.6); } to { opacity: 1; transform: none; } }
  @keyframes hole {
    0% { --hole: 0px; }
    100% { --hole: 150vmax; opacity: 0.4; }
  }
</style>
