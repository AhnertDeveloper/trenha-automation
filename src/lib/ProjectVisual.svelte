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

  {#if kind === 'board'}
    <!-- quadro de tarefas: quatro etapas, um card andando de coluna -->
    {#each [['mapeada', 't-dim'], ['em dev', 't-cyan'], ['em testes', 't-amber'], ['testado', 't-matrix']] as [col, cls], i}
      <rect x={22 + i * 82} y="16" width="74" height="140" rx="7" fill="#05090c" stroke="var(--border-strong)" />
      <text x={30 + i * 82} y="31" class="mono {cls}" font-size="7.5">{col}</text>
    {/each}
    {#each [[0, 40, 'PROJ-41'], [0, 74, 'PROJ-45'], [1, 40, 'PROJ-38'], [2, 40, 'PROJ-36'], [3, 40, 'PROJ-31'], [3, 74, 'PROJ-33']] as [c, y, code], i}
      <g class="row" style="animation-delay:{i * 0.2}s">
        <rect x={28 + c * 82} y={y} width="62" height="28" rx="5" fill="url(#pv-win-{kind})" stroke="var(--border)" />
        <text x={34 + c * 82} y={y + 11} class="mono t-text" font-size="7">{code}</text>
        <rect x={34 + c * 82} y={y + 16} width="44" height="4" rx="2" fill="rgba(232,243,238,0.12)" />
      </g>
    {/each}
    <g class="move">
      <rect x="110" y="74" width="62" height="28" rx="5" fill="rgba(0,255,156,0.12)" stroke="var(--matrix)" />
      <text x="116" y="85" class="mono t-matrix" font-size="7">PROJ-42</text>
      <text x="116" y="96" class="mono t-dim" font-size="6">3/3 testes ✓</text>
    </g>

  {:else if kind === 'browser'}
    <!-- navegador com refs e cursor clicando -->
    <rect x="34" y="16" width="292" height="142" rx="8" fill="url(#pv-win-{kind})" stroke="var(--border-strong)" />
    <circle cx="48" cy="28" r="3" fill="#ff6b6b" opacity=".7" />
    <circle cx="58" cy="28" r="3" fill="var(--amber)" opacity=".7" />
    <circle cx="68" cy="28" r="3" fill="var(--matrix)" opacity=".7" />
    <rect x="82" y="21" width="200" height="14" rx="7" fill="rgba(255,255,255,0.04)" stroke="var(--border)" />
    <text x="92" y="31" class="mono t-dim" font-size="8">app.exemplo.com/cadastro</text>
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
    <text x="44" y="34" class="mono t-dim" font-size="8">agente · MCP do Trenha · chave trh_</text>
    {#each [['t-matrix', '› ler_tarefa  PROJ-42'], ['t-text', '  3 ajustes · 0 dúvidas abertas'], ['t-text', '  marcar_teste  2 ok  + print'], ['t-cyan', '  registrar_nota  arquivos e o que não testou'], ['t-amber', '  mudar_etapa  em testes']] as [cls, line], i}
      <text x="44" y={54 + i * 15} class="mono {cls} type" font-size="8" style="animation-delay:{i * 0.5}s">{line}</text>
    {/each}
    <text x="44" y="138" class="mono t-dim" font-size="7">contexto</text>
    <rect x="86" y="132" width="200" height="7" rx="3.5" fill="rgba(255,255,255,0.05)" />
    <rect class="ctx" x="86" y="132" width="70" height="7" rx="3.5" fill="var(--matrix)" />
    <text x="292" y="139" class="mono t-matrix" font-size="7">22k</text>
    <rect class="caret" x="44" y="124" width="5" height="2" fill="var(--matrix)" />

  {:else if kind === 'sync'}
    <!-- Trenha no centro, conexões em volta -->
    <path class="flow" d="M150 85 H96" />
    <path class="flow" d="M210 85 H264" />
    <path class="flow" d="M180 64 V40" />
    <path class="flow" d="M180 106 V130" />
    <rect x="150" y="64" width="60" height="42" rx="8" fill="url(#pv-win-{kind})" stroke="var(--matrix)" />
    <text x="180" y="83" class="mono t-matrix" font-size="9" text-anchor="middle">Trenha</text>
    <text x="180" y="96" class="mono t-dim" font-size="6.5" text-anchor="middle">eventos</text>
    {#each [[40, 74, 'Jira', 'status'], [264, 74, 'Git', 'entregas'], [150, 14, 'Webhooks', 'Teams · Slack'], [150, 130, 'Agenda', 'tarefa parada']] as [x, y, name, sub], i}
      <g class="conn" style="animation-delay:{i * 0.75}s">
        <rect x={x} y={y} width={i < 2 ? 56 : 60} height="24" rx="5" fill="rgba(255,209,102,0.05)" stroke="rgba(255,209,102,0.35)" />
        <text x={x + (i < 2 ? 28 : 30)} y={y + 10} class="mono t-text" font-size="7" text-anchor="middle">{name}</text>
        <text x={x + (i < 2 ? 28 : 30)} y={y + 19} class="mono t-dim" font-size="5.5" text-anchor="middle">{sub}</text>
      </g>
    {/each}

  {:else if kind === 'ia'}
    <!-- conversa com IA: provedor, resposta ao vivo e tok/s -->
    <rect x="30" y="16" width="300" height="142" rx="8" fill="#05090c" stroke="var(--border-strong)" />
    {#each ['local', 'Anthropic', 'OpenAI', 'Gemini', 'Ollama'] as prov, i}
      <rect x={42 + i * 56} y="24" width="50" height="14" rx="7" fill={i === 0 ? 'rgba(0,255,156,0.16)' : 'rgba(255,255,255,0.03)'} stroke={i === 0 ? 'var(--matrix)' : 'var(--border)'} />
      <text x={67 + i * 56} y="34" class="mono {i === 0 ? 't-matrix' : 't-dim'}" font-size="6.5" text-anchor="middle">{prov}</text>
    {/each}
    <rect x="160" y="50" width="158" height="18" rx="6" fill="rgba(89,227,255,0.08)" stroke="var(--border)" />
    <text x="168" y="62" class="mono t-cyan" font-size="7">quais tarefas estão paradas?</text>
    {#each [['t-dim', '› pensando…'], ['t-amber', '  listar_tarefas  etapa=em testes'], ['t-text', '  PROJ-36 e PROJ-38 sem mudança há 4 dias.']] as [cls, line], i}
      <text x="44" y={86 + i * 15} class="mono {cls} type" font-size="7.5" style="animation-delay:{i * 0.6}s">{line}</text>
    {/each}
    <text x="44" y="146" class="mono t-dim" font-size="7">ao vivo · websocket</text>
    <text x="316" y="146" class="mono t-matrix" font-size="7" text-anchor="end">48 tok/s</text>

  {:else if kind === 'cli'}
    <!-- terminal com o comando trenha -->
    <rect x="30" y="16" width="300" height="142" rx="8" fill="#05090c" stroke="var(--border-strong)" />
    <text x="44" y="36" class="mono t-matrix" font-size="8">$ trenha ler PROJ-42</text>
    <text x="44" y="50" class="mono t-text" font-size="8">  etapa  em desenvolvimento · 3 ajustes</text>
    <text x="44" y="62" class="mono t-text" font-size="8">  dúvidas abertas  0</text>
    <text x="44" y="82" class="mono t-matrix" font-size="8">$ trenha teste PROJ-42 2 ok --print tela.jpg</text>
    <text x="44" y="96" class="mono t-cyan" font-size="8">  teste 2 marcado · anexo enviado</text>
    <text x="44" y="116" class="mono t-matrix" font-size="8">$ trenha git-sync ./repo</text>
    <text x="44" y="130" class="mono t-cyan" font-size="8">  2 entregas novas registradas</text>
    <rect class="caret" x="44" y="140" width="5" height="2" fill="var(--matrix)" />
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
  .conn rect { animation: conn-on 3s ease-in-out infinite; animation-delay: inherit; }
  .move { animation: move 6s ease-in-out infinite; }

  @keyframes fade-in { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: none; } }
  @keyframes press { 0%, 40%, 60%, 100% { transform: scale(1); } 50% { transform: scale(0.94); } }
  @keyframes ripple { 0%, 45% { opacity: 0; transform: scale(0.5); } 50% { opacity: 1; } 100% { opacity: 0; transform: scale(4); } }
  @keyframes cursor { 0% { transform: translate(90px, -50px); } 45%, 100% { transform: translate(0, 0); } }
  @keyframes ctx { 0%, 100% { width: 70px; } 50% { width: 110px; } }
  @keyframes blink { 50% { opacity: 0; } }
  @keyframes dash { to { stroke-dashoffset: -9; } }
  @keyframes conn-on { 0%, 12%, 100% { fill: rgba(255,209,102,0.05); stroke: rgba(255,209,102,0.35); } 4% { fill: rgba(0,255,156,0.22); stroke: var(--matrix); } }
  @keyframes move { 0%, 30% { transform: translate(0, 0); } 45%, 75% { transform: translate(82px, 0); } 90%, 100% { transform: translate(0, 0); opacity: 1; } }

  @media (prefers-reduced-motion: reduce) {
    .pv * { animation: none !important; }
  }
</style>
