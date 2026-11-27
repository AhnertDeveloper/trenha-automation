<script>
  import { onMount } from 'svelte';
  import { ACESFilmicToneMapping, Clock, FogExp2, PerspectiveCamera, Scene, Vector2, WebGLRenderer } from 'three';
  import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
  import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
  import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
  import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
  import { C, buildMCPCore, buildToolTunnel, updateMCPCore, updateToolTunnel } from './tunnel.js';
  import { demos } from '../data.js';
  import NavigateScene from './scenes/NavigateScene.svelte';
  import FlowScene from './scenes/FlowScene.svelte';
  import BatchScene from './scenes/BatchScene.svelte';
  import AuditScene from './scenes/AuditScene.svelte';
  import MusicScene from './scenes/MusicScene.svelte';

  // cena animada de cada ferramenta (por nome da tool em data.js)
  const SCENES = {
    browser_navigate: NavigateScene,
    browser_flow: FlowScene,
    browser_batch: BatchScene,
    browser_audit: AuditScene,
    play_music: MusicScene,
  };

  // ═══════════════════════════════════════════════════════
  //  DEMONSTRAÇÕES — no fundo, um túnel com um cubo de energia
  //  por ferramenta: a câmera atravessa os cubos conforme o
  //  scroll, como um filme, e chega ao núcleo do MCP no fim.
  // ═══════════════════════════════════════════════════════

  let canvas;
  let stage;
  let wrapper;
  let mcp;
  let tunnel;
  let renderer, scene, camera, composer, bloom, clock;
  let frameId = null;
  let stageIdle = false;
  let reducedMotion = false;
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let list;
  let frame;
  let stageIO;

  // núcleo do MCP montado e calmo, esperando no fim do túnel
  const CORE_STATE = { assemble: 1, build: 1, explode: 0, calm: 0, orbit: 0 };
  const TOOL_COLORS = [C.cyan, C.matrix, C.amber, C.ice, C.matrix];
  let activeIndex = $state(0);
  // posição fracionária do scroll entre as demos (0 → n-1)
  let progress = 0;
  let progressCur = 0;

  function init() {
    renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setClearColor(0x02050a, 1);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;

    scene = new Scene();
    scene.fog = new FogExp2(0x02050a, 0.04);
    camera = new PerspectiveCamera(58, 1, 0.1, 220);

    tunnel = buildToolTunnel(scene, demos.items.map((d, i) => ({ ...d, color: TOOL_COLORS[i % TOOL_COLORS.length] })));
    mcp = buildMCPCore(scene);

    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(1, 1), 0.6, 0.45, 0.55);
    composer.addPass(bloom);
    composer.addPass(new OutputPass());

    clock = new Clock();
    resize();
  }

  function resize() {
    if (!canvas || !renderer) return;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    composer.setSize(w, h);
    bloom.resolution.set(w / 2, h / 2);
    camera.aspect = w / h;
    camera.fov = w / h < 0.9 ? 66 : 58;
    camera.updateProjectionMatrix();
  }

  function renderFrame(t) {
    updateToolTunnel(tunnel, progressCur, t, camera, mouse);
    updateMCPCore(mcp, CORE_STATE, t, camera);
    // updateMCPCore redefine só x e z; y é fixado aqui para não acumular
    mcp.group.position.x += tunnel.end.x;
    mcp.group.position.z += tunnel.end.z;
    mcp.group.position.y = tunnel.end.y;
    // flash de bloom ao atravessar cada cubo
    bloom.strength = 0.6 + Math.sin((progressCur % 1) * Math.PI) * 0.35;
    composer.render();
  }

  function loop() {
    if (stageIdle) { frameId = null; return; }
    clock.getDelta();
    const t = clock.getElapsedTime();
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    progressCur += (progress - progressCur) * 0.06;
    renderFrame(t);
    frameId = requestAnimationFrame(loop);
  }

  // ── alinhamento card ↔ quadro ───────────────────────────
  // No desktop o quadro fica sticky: o centro do card ativo deve
  // coincidir com o centro do quadro. O respiro antes do primeiro
  // e depois do último card é medido para que isso valha nas pontas.
  const isPinned = () => getComputedStyle(stage).position === 'sticky';
  const frameMid = () => frame.offsetTop + frame.offsetHeight / 2;
  const cards = () => Array.from(list.querySelectorAll('.demo'));
  const FINALE = 0.45;

  function align() {
    if (!list || !frame) return;
    const items = cards();
    if (!isPinned()) {
      list.style.paddingTop = list.style.paddingBottom = '';
      return;
    }
    const mid = frameMid();
    list.style.paddingTop = `${Math.max(0, mid - items[0].offsetHeight / 2)}px`;
    // + FINALE: rolagem extra depois do último card para a câmera chegar ao núcleo
    list.style.paddingBottom = `${Math.max(0, stage.offsetHeight - mid - items.at(-1).offsetHeight / 2) + stage.offsetHeight * FINALE}px`;
  }

  function track() {
    if (!list || !frame) return;
    const ref = isPinned() ? stage.getBoundingClientRect().top + frameMid() : window.innerHeight / 2;
    const mids = cards().map((el) => { const r = el.getBoundingClientRect(); return r.top + r.height / 2; });
    let best = 0;
    mids.forEach((m, i) => { if (Math.abs(m - ref) < Math.abs(mids[best] - ref)) best = i; });
    activeIndex = best;
    // fração entre o card anterior e o próximo ao centro do quadro
    let f = 0;
    if (ref >= mids.at(-1)) {
      const step = mids.length > 1 ? mids.at(-1) - mids.at(-2) : 1;
      f = mids.length - 1 + Math.min(0.75, (ref - mids.at(-1)) / step);
    }
    else if (ref > mids[0]) {
      const i = mids.findIndex((m) => m > ref) - 1;
      f = i + (ref - mids[i]) / (mids[i + 1] - mids[i]);
    }
    progress = f;
    if (reducedMotion && renderer) { progressCur = activeIndex; renderFrame(0); }
  }

  function goToDemo(i) {
    const el = cards()[i];
    if (!el) return;
    const r = el.getBoundingClientRect();
    const ref = isPinned() ? frameMid() : window.innerHeight / 2;
    window.scrollTo({ top: window.scrollY + r.top + r.height / 2 - ref, behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  onMount(() => {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    init();

    let trackId = null;
    const onScroll = () => {
      if (trackId) return;
      trackId = requestAnimationFrame(() => { trackId = null; track(); });
    };
    const onResize = () => { resize(); align(); track(); };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    align();
    track();
    document.fonts?.ready.then(() => { align(); track(); });

    if (reducedMotion) {
      progressCur = activeIndex;
      renderFrame(0);
      return () => {
        window.removeEventListener('resize', onResize);
        window.removeEventListener('scroll', onScroll);
        scene.traverse((obj) => {
          obj.geometry?.dispose();
          const m = obj.material;
          if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.map?.dispose(); x.dispose(); });
        });
        composer.dispose();
        renderer.dispose();
      };
    }

    const onMouse = (e) => {
      const r = stage.getBoundingClientRect();
      mouse.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      mouse.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    stage.addEventListener('mousemove', onMouse, { passive: true });

    stageIO = new IntersectionObserver(([e]) => {
      stageIdle = !e.isIntersecting;
      if (!stageIdle && !frameId && !document.hidden) frameId = requestAnimationFrame(loop);
    }, { threshold: 0 });
    stageIO.observe(stage);

    const onVisibility = () => {
      if (document.hidden) {
        if (frameId) cancelAnimationFrame(frameId);
        frameId = null;
      } else if (!stageIdle && !frameId) {
        clock.getDelta();
        frameId = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    frameId = requestAnimationFrame(loop);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      if (trackId) cancelAnimationFrame(trackId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      stage.removeEventListener('mousemove', onMouse);
      document.removeEventListener('visibilitychange', onVisibility);
      stageIO?.disconnect();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        const m = obj.material;
        if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.map?.dispose(); x.dispose(); });
      });
      composer.dispose();
      renderer.dispose();
    };
  });
</script>

<section id="demos" class="demos" aria-labelledby="demos-title">
  <div class="container">
    <header class="section-head">
      <span class="kicker">{demos.kicker}</span>
      <h2 id="demos-title" class="section-title">{@html demos.title}</h2>
      <p class="section-subtitle">{demos.subtitle}</p>
    </header>

    <div class="demos-shell" bind:this={wrapper}>
      <div class="demos-stage" bind:this={stage}>
        <div class="demos-canvas-wrap" aria-hidden="true" bind:this={frame}>
          <canvas bind:this={canvas}></canvas>
          <div class="demos-canvas-fade"></div>
          {#key activeIndex}
            <div class="demos-caption">
              <span class="demos-caption-number">{demos.items[activeIndex].number}</span>
              <span class="demos-caption-tool">{demos.items[activeIndex].tool}</span>
            </div>
          {/key}
        </div>
        <div class="demos-dots">
          {#each demos.items as item, i}
            <button
              type="button"
              class:is-active={i === activeIndex}
              class="demos-dot"
              aria-label={`Ir para ${item.tool}`}
              onclick={() => goToDemo(i)}
            ></button>
          {/each}
        </div>
      </div>

      <div class="demos-list" bind:this={list}>
        {#each demos.items as item, i}
          <article class:is-active={i === activeIndex} class="demo" data-index={i}>
            <div class="demo-head">
              <span class="demo-number">{item.number}</span>
              <span class="demo-tool">{item.tool}</span>
            </div>
            <h3 class="demo-title">{item.title}</h3>
            <p class="demo-text">{item.text}</p>
            <!-- espaço de altura fixa: o card ativo mostra a cena animada da tool
                 por cima do exemplo (que continua no DOM para leitores de tela) -->
            <div class="demo-stagebox">
              <pre class="demo-example"><code>{item.example}</code></pre>
              {#if i === activeIndex && SCENES[item.tool]}
                {@const ToolScene = SCENES[item.tool]}
                <div class="demo-scene" aria-hidden="true"><ToolScene /></div>
              {/if}
            </div>
          </article>
        {/each}
      </div>
    </div>
  </div>
</section>
