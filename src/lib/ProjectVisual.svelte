<script>
  // Ilustração de cada card do portfólio (SVG animado, sem imagens externas).
  // `kind` vem de portfolio.items[].visual em data.js.
  let { kind } = $props();
</script>

<svg class="pv" viewBox="0 0 360 170" preserveAspectRatio="xMidYMid slice" role="presentation">
  <defs>
    <linearGradient id="pv-win-{kind}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0d1a22" />
      <stop offset="1" stop-color="#070f14" />
    </linearGradient>
  </defs>

  {#if kind === 'deploy'}
    <!-- roteiro de ambiente novo: perguntas à esquerda, etapas montadas à direita -->
    <rect x="30" y="18" width="128" height="136" rx="8" fill="#05090c" stroke="var(--border-strong)" />
    <text x="42" y="36" class="mono t-dim" font-size="8">novo cliente</text>
    {#each [['nome', 'acme'], ['IP fixo', '10.0.4.21'], ['ecommerce', 'sim'], ['integração', 'SAP']] as [q, v], i}
      <text x="42" y={56 + i * 24} class="mono t-cyan type" font-size="7" style="animation-delay:{i * 0.4}s">{q}?</text>
      <text x="42" y={67 + i * 24} class="mono t-text type" font-size="8" style="animation-delay:{i * 0.4 + 0.2}s">› {v}</text>
    {/each}
    <path class="flow" d="M158 86 H186" />
    {#each [['frontend', 'subdomínio + build'], ['backend', 'API + banco'], ['Cloud Build', 'gatilho de deploy'], ['regras', 'Exits do cliente']] as [step, sub], i}
      <g class="row" style="animation-delay:{0.6 + i * 0.45}s">
        <rect x="186" y={20 + i * 34} width="144" height="28" rx="6" fill="url(#pv-win-{kind})" stroke={i === 3 ? 'var(--amber)' : 'var(--matrix-dim)'} />
        <circle cx="200" cy={34 + i * 34} r="6" fill="rgba(0,255,156,0.15)" stroke="var(--matrix)" />
        <path d={`M197 ${34 + i * 34} l2 2.5 l4 -5`} fill="none" stroke="var(--matrix)" stroke-width="1.4" />
        <text x="214" y={32 + i * 34} class="mono t-text" font-size="8">{step}</text>
        <text x="214" y={42 + i * 34} class="mono t-dim" font-size="6.5">{sub}</text>
      </g>
    {/each}

  {:else if kind === 'browser'}
    <!-- navegador com refs e cursor clicando -->
    <rect x="34" y="16" width="292" height="142" rx="8" fill="url(#pv-win-{kind})" stroke="var(--border-strong)" />
    <circle cx="48" cy="28" r="3" fill="#ff6b6b" opacity=".7" />
    <circle cx="58" cy="28" r="3" fill="var(--amber)" opacity=".7" />
    <circle cx="68" cy="28" r="3" fill="var(--matrix)" opacity=".7" />
    <rect x="82" y="21" width="200" height="14" rx="7" fill="rgba(255,255,255,0.04)" stroke="var(--border)" />
    <text x="92" y="31" class="mono t-dim" font-size="8">app.cliente.com/pedidos</text>
    <rect x="50" y="48" width="120" height="8" rx="3" fill="rgba(232,243,238,0.18)" />
    <rect x="50" y="62" width="180" height="6" rx="3" fill="rgba(232,243,238,0.08)" />
    <rect x="50" y="74" width="160" height="6" rx="3" fill="rgba(232,243,238,0.08)" />
    <rect x="50" y="92" width="110" height="18" rx="4" fill="none" stroke="var(--cyan)" stroke-dasharray="3 3" />
    <text x="56" y="104" class="mono t-dim" font-size="8">Maria</text>
    <text x="164" y="104" class="mono t-cyan" font-size="7">e7</text>
    <rect class="btn" x="50" y="120" width="70" height="20" rx="5" fill="rgba(0,255,156,0.16)" stroke="var(--matrix)" />
    <text x="62" y="133" class="mono t-matrix" font-size="8">Salvar</text>
    <text x="124" y="133" class="mono t-cyan" font-size="7">e12</text>
    <circle class="ripple" cx="92" cy="130" r="4" fill="none" stroke="var(--matrix)" />
    <path class="cursor" d="M92 130 l0 16 l4 -4 l4 8 l3 -1.5 l-4 -8 l6 0 z" fill="var(--text)" stroke="#03060a" stroke-width="1" />
    <rect x="240" y="48" width="72" height="92" rx="5" fill="rgba(0,255,156,0.04)" stroke="var(--border)" />
    <text x="248" y="62" class="mono t-matrix" font-size="7">audit</text>
    {#each ['console 0', '4xx 0', 'img ok', 'LCP 1.2s', 'CLS 0.01'] as item, i}
      <text x="248" y={78 + i * 13} class="mono t-dim" font-size="7">✓ {item}</text>
    {/each}

  {:else if kind === 'agent'}
    <!-- terminal do agente local com barra de contexto -->
    <rect x="30" y="16" width="300" height="142" rx="8" fill="#05090c" stroke="var(--border-strong)" />
    <text x="44" y="34" class="mono t-dim" font-size="8">llama-server · :8888 · modelo local</text>
    {#each [['t-matrix', '› lê o pedido e procura a função no grafo'], ['t-text', '  graft_find_code  carrinho.chave'], ['t-text', '  edit  Cart.controller.js  +4 −1'], ['t-cyan', '  check  sem erros'], ['t-amber', '  loop-guard  ok']] as [cls, line], i}
      <text x="44" y={54 + i * 15} class="mono {cls} type" font-size="8" style="animation-delay:{i * 0.5}s">{line}</text>
    {/each}
    <text x="44" y="138" class="mono t-dim" font-size="7">contexto</text>
    <rect x="86" y="132" width="200" height="7" rx="3.5" fill="rgba(255,255,255,0.05)" />
    <rect class="ctx" x="86" y="132" width="70" height="7" rx="3.5" fill="var(--matrix)" />
    <text x="292" y="139" class="mono t-matrix" font-size="7">22k</text>
    <rect class="caret" x="44" y="124" width="5" height="2" fill="var(--matrix)" />

  {:else if kind === 'erp'}
    <!-- fluxo app → API → um dos 12 ERPs -->
    <path class="flow" d="M80 85 H128" />
    <path class="flow" d="M188 85 H212" />
    <g>
      <rect x="38" y="49" width="42" height="72" rx="8" fill="url(#pv-win-{kind})" stroke="var(--matrix)" />
      <rect x="45" y="61" width="28" height="5" rx="2" fill="rgba(232,243,238,0.2)" />
      <rect x="45" y="71" width="28" height="12" rx="2" fill="rgba(0,255,156,0.18)" />
      <rect x="45" y="89" width="20" height="4" rx="2" fill="rgba(232,243,238,0.12)" />
      <rect x="45" y="97" width="24" height="4" rx="2" fill="rgba(232,243,238,0.12)" />
      <text x="59" y="137" class="mono t-dim" font-size="8" text-anchor="middle">app</text>
    </g>
    <g>
      <rect x="128" y="62" width="60" height="46" rx="8" fill="url(#pv-win-{kind})" stroke="var(--cyan)" />
      <text x="158" y="83" class="mono t-cyan" font-size="9" text-anchor="middle">API</text>
      <text x="158" y="96" class="mono t-dim" font-size="7" text-anchor="middle">Laravel</text>
      <text x="158" y="124" class="mono t-dim" font-size="7" text-anchor="middle">regra do cliente</text>
    </g>
    <rect x="212" y="14" width="124" height="142" rx="8" fill="#05090c" stroke="var(--border-strong)" />
    <text x="222" y="28" class="mono t-amber" font-size="7">12 ERPs</text>
    {#each ['SAP', 'SAP B1', 'Datasul', 'Protheus', 'Winthor', 'Consinco', 'Sankhya', 'Omie', 'Bling', 'A1', 'Avisnet', 'MCI'] as erp, i}
      <g class="erp" style="animation-delay:{i * 0.5}s">
        <rect x={220 + (i % 2) * 56} y={34 + Math.floor(i / 2) * 20} width="52" height="16" rx="4" fill="rgba(255,209,102,0.05)" stroke="rgba(255,209,102,0.35)" />
        <text x={246 + (i % 2) * 56} y={45 + Math.floor(i / 2) * 20} class="mono t-text" font-size="7" text-anchor="middle">{erp}</text>
      </g>
    {/each}
    <circle class="packet p1" r="3.5" fill="var(--matrix)" />

  {:else if kind === 'cli'}
    <!-- terminal com comandos seguros -->
    <rect x="30" y="16" width="300" height="142" rx="8" fill="#05090c" stroke="var(--border-strong)" />
    <text x="44" y="36" class="mono t-matrix" font-size="8">$ db "SELECT status, COUNT(*) FROM pedidos"</text>
    <text x="44" y="50" class="mono t-dim" font-size="8">  status      total</text>
    <text x="44" y="62" class="mono t-text" font-size="8">  integrado    1.284</text>
    <text x="44" y="74" class="mono t-text" font-size="8">  pendente        12</text>
    <text x="44" y="94" class="mono t-matrix" font-size="8">$ db "UPDATE pedidos SET ..."</text>
    <text x="44" y="108" class="mono t-amber blink" font-size="8">  bloqueado: só SELECT, SHOW e EXPLAIN</text>
    <text x="44" y="128" class="mono t-matrix" font-size="8">$ impacto rota pedidos/enviar</text>
    <text x="44" y="142" class="mono t-cyan" font-size="8">  3 chamadas · 2 telas · 1 exit de cliente</text>

  {:else if kind === 'ios'}
    <!-- dois iPhones lado a lado: prd x corrigido -->
    {#each [{ x: 92, label: 'prd', ok: false }, { x: 214, label: 'corrigido', ok: true }] as phone}
      <g>
        <rect x={phone.x} y="14" width="56" height="112" rx="11" fill="url(#pv-win-{kind})" stroke={phone.ok ? 'var(--matrix)' : 'var(--text-faint)'} />
        <rect x={phone.x + 20} y="19" width="16" height="4" rx="2" fill="#03060a" />
        <rect x={phone.x + 8} y="32" width="40" height="6" rx="2" fill="rgba(232,243,238,0.18)" />
        <rect x={phone.x + 8} y="44" width="40" height="30" rx="4" fill="rgba(89,227,255,0.08)" stroke="var(--border)" />
        <rect x={phone.x + 8} y="84" width="40" height="12" rx="4" fill={phone.ok ? 'rgba(0,255,156,0.2)' : 'rgba(255,107,107,0.12)'} stroke={phone.ok ? 'var(--matrix)' : '#ff6b6b'} />
        <circle class="touch" cx={phone.x + 28} cy="90" r="5" fill="none" stroke={phone.ok ? 'var(--matrix)' : '#ff6b6b'} />
        <text x={phone.x + 28} y="142" class="mono {phone.ok ? 't-matrix' : 't-dim'}" font-size="8" text-anchor="middle">{phone.label}</text>
        <text x={phone.x + 28} y="156" class="mono {phone.ok ? 't-matrix' : 't-amber'}" font-size="7" text-anchor="middle">{phone.ok ? 'touchend ✓' : 'touchend ✗'}</text>
      </g>
    {/each}
  {/if}
</svg>

<style>
  .pv { width: 100%; height: 100%; display: block; }
  .mono { font-family: var(--mono); }
  .t-text { fill: var(--text); }
  .t-dim { fill: var(--text-dim); }
  .t-cyan { fill: var(--cyan); }
  .t-matrix { fill: var(--matrix); }
  .t-amber { fill: var(--amber); }

  .row { animation: fade-in 0.6s both; }
  .btn { animation: press 3s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .ripple { animation: ripple 3s ease-out infinite; transform-box: fill-box; transform-origin: center; }
  .cursor { animation: cursor 3s ease-in-out infinite; }
  .type { animation: fade-in 0.4s both; }
  .ctx { animation: ctx 5s ease-in-out infinite; }
  .caret { animation: blink 1s steps(1) infinite; }
  .blink { animation: blink 1.6s steps(1) infinite; }
  .flow { fill: none; stroke: var(--matrix-dim); stroke-width: 1.5; stroke-dasharray: 4 5; animation: dash 1.2s linear infinite; }
  .packet { offset-path: path('M59 85 H212'); animation: travel 3.2s ease-in-out infinite; }
  .erp rect { animation: erp-on 6s ease-in-out infinite; animation-delay: inherit; }
  .touch { animation: ripple 2.2s ease-out infinite; transform-box: fill-box; transform-origin: center; }

  @keyframes fade-in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
  @keyframes press { 0%, 40%, 60%, 100% { transform: scale(1); } 50% { transform: scale(0.94); } }
  @keyframes ripple { 0%, 45% { opacity: 0; transform: scale(0.5); } 50% { opacity: 1; } 100% { opacity: 0; transform: scale(4); } }
  @keyframes cursor { 0% { transform: translate(90px, -50px); } 45%, 100% { transform: translate(0, 0); } }
  @keyframes ctx { 0%, 100% { width: 70px; } 50% { width: 110px; } }
  @keyframes blink { 50% { opacity: 0; } }
  @keyframes dash { to { stroke-dashoffset: -9; } }
  @keyframes erp-on { 0%, 12%, 100% { fill: rgba(255,209,102,0.05); stroke: rgba(255,209,102,0.35); } 4% { fill: rgba(0,255,156,0.22); stroke: var(--matrix); } }
  @keyframes travel { 0% { offset-distance: 0%; opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { offset-distance: 100%; opacity: 0; } }

  @media (prefers-reduced-motion: reduce) {
    .pv * { animation: none !important; }
  }
</style>
