<script>
  import { onMount } from 'svelte';
  import { ACESFilmicToneMapping, Clock, FogExp2, Group, PerspectiveCamera, Scene, Vector2, WebGLRenderer } from 'three';
  import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
  import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
  import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
  import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
  import gsap from 'gsap';
  import { ScrollTrigger } from 'gsap/ScrollTrigger';
  import Lenis from 'lenis';
  import { isMobile, pixelRatio, onViewportResize } from './device.js';
  import { hero, cta } from '../data.js';
  import {
    buildFibers, buildBinaryBands,
    buildStreaks, buildCore,
    buildMCPCore, updateMCPCore,
  } from './tunnel.js';

  gsap.registerPlugin(ScrollTrigger);

  // ═══════════════════════════════════════════════════════
  //  SCROLLYTELLING — portfólio Trenha · MCP
  //  Fundo fixo: túnel de dados (fibras de vidro com pulsos,
  //  faixas de binário, rastros de luz e núcleo de partículas).
  //  Na frente: o servidor MCP — 12 fragmentos (dodecaedro)
  //  + nós host/cliente/LLM/tools/resources/prompts ligados
  //  por conexões que se desenham com o scroll.
  //  4 seções de 100svh com scrub:
  //    01 monta · 02 gira e aproxima · 03 explode · 04 CTA
  // ═══════════════════════════════════════════════════════

  const sentinels = [
    {
      kicker: '01 · Conectar',
      title: 'Conexões que se <span>constroem</span>',
      body: 'Host, cliente e modelo começam soltos. Cada ferramenta, recurso e prompt se encaixa num único servidor MCP — ligação por ligação.',
      side: 'left',
    },
    {
      kicker: '02 · Orquestrar',
      title: 'Um contrato.<br/>Todo o <span>contexto</span>.',
      body: 'O servidor expõe o que o modelo precisa saber e fazer: dados do ERP, telas, APIs, arquivos. A IA chama, o MCP executa.',
      side: 'right',
    },
    {
      kicker: '03 · Escalar',
      title: 'Dados em <span>fluxo</span>',
      body: 'Quando o volume cresce, o servidor se abre em rede: cada peça vira um fluxo próprio, local ou na nuvem, sem perder o controle.',
      side: 'left',
    },
    {
      kicker: '04 · Construir',
      title: 'Transforme um processo em <span>MCP</span>',
      body: cta.body,
      side: 'center',
      buttons: true,
    },
  ];



  let canvas;
  let wrapper;
  let vignette, grain;
  let renderer, scene, camera, composer, bloom;
  let clock;
  let frameId = null;
  let lenis;
  let anchorHandler = null;
  let scrollTriggers = [];
  let reducedMotion = false;
  let isVisible = true;
  const tickerCallback = (time) => lenis && lenis.raf(time * 1000);

  // estado animado
  const progress = { current: 0, target: 0 };
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let scrollBoost = 0;
  let flowTime = 0;

  // objetos
  const tunnelUniforms = { uTime: { value: 0 }, uOpacity: { value: 1 } };
  let streaks;      // { lines, data: Float32Array }
  let corePoints;
  let coreGlow, coreGlowWarm;
  let mcp;          // { group, fragments, nodes, links, packets, core, coreGlow }


  // ── montagem ─────────────────────────────────────────────
  function init() {
    renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(pixelRatio());
    renderer.setClearColor(0x02050a, 1);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.95;

    scene = new Scene();
    scene.fog = new FogExp2(0x02050a, 0.006);
    camera = new PerspectiveCamera(58, 1, 0.1, 220);
    camera.position.set(0, 0, 9);

    const tunnel = new Group();
    scene.add(tunnel);
    buildFibers(tunnel, tunnelUniforms);
    buildBinaryBands(tunnel, tunnelUniforms);
    streaks = buildStreaks(tunnel);
    ({ corePoints, coreGlow, coreGlowWarm } = buildCore(tunnel));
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
    bloom.resolution.set(w / (isMobile() ? 4 : 2), h / (isMobile() ? 4 : 2));
    camera.aspect = w / h;
    // tela estreita: abre o campo de visão para o objeto caber
    camera.fov = w / h < 0.8 ? 72 : 58;
    camera.updateProjectionMatrix();
  }

  const clamp01 = (t) => Math.max(0, Math.min(1, t));
  const smooth = (a, b, t) => {
    const x = clamp01((t - a) / (b - a));
    return x * x * (3 - 2 * x);
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  // ── cena a partir do progresso do scroll ─────────────────
  function applyScene(p, t, dt) {
    const assemble = smooth(0.0, 0.24, p);          // 01: peças se encaixam
    const build = smooth(0.08, 0.3, p);             // 01: conexões se desenham
    const orbit = smooth(0.26, 0.52, p);            // 02: gira e aproxima
    const explode = smooth(0.5, 0.7, p) * (1 - smooth(0.74, 0.88, p)); // 03: explode · 04: volta
    const calm = smooth(0.74, 0.88, p);             // 04

    // velocidade do túnel: cresce na explosão e com a rolagem
    const speed = 0.45 + explode * 2.2 + scrollBoost;
    flowTime += dt * speed;
    tunnelUniforms.uTime.value = flowTime;
    tunnelUniforms.uOpacity.value = lerp(0.62, 0.42, assemble) + explode * 0.7 - calm * 0.12;

    // rastros
    const pos = streaks.lines.geometry.attributes.position.array;
    const d = streaks.data;
    const len = 0.8 + speed * 2.6;
    for (let i = 0; i < d.length / 4; i++) {
      let z = d[i * 4 + 2] + dt * d[i * 4 + 3] * speed * 22;
      if (z > 12) z = -95 + Math.random() * 10;
      d[i * 4 + 2] = z;
      const r = d[i * 4 + 1] * (0.25 + 0.75 * clamp01((z + 95) / 105));
      const x = Math.cos(d[i * 4]) * r, y = Math.sin(d[i * 4]) * r;
      pos.set([x, y, z, x * 0.97, y * 0.97, z - len * d[i * 4 + 3]], i * 6);
    }
    streaks.lines.geometry.attributes.position.needsUpdate = true;
    streaks.lines.material.opacity = 0.45 + explode * 0.55;

    corePoints.rotation.z = t * 0.05;
    coreGlow.material.opacity = 0.22 + Math.sin(t * 0.8) * 0.04 + explode * 0.3;
    coreGlowWarm.material.opacity = 0.35 + Math.sin(t * 1.3) * 0.1;

    updateMCPCore(mcp, { assemble, build, explode, calm, orbit }, t, camera);

    // câmera: parallax do mouse
    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    camera.position.x = mouse.x * 1.2;
    camera.position.y = -mouse.y * 0.8;
    camera.position.z = 9 - orbit * 1.2;
    camera.lookAt(mouse.x * 0.4, -mouse.y * 0.25, -30);
    camera.rotateZ(mouse.x * -0.03 + Math.sin(t * 0.2) * 0.01);

    bloom.strength = 0.6 + explode * 0.35;
  }

  function loop() {
    if (!isVisible) { frameId = null; return; }
    const dt = Math.min(clock.getDelta(), 0.05) || 0.016;
    const t = clock.getElapsedTime();
    // fade do cenário guiado pelo progresso alvo (síncrono com o ScrollTrigger),
    // não pelo progresso eased — o ease fica para a coreografia, e o fundo
    // nunca pode ficar bloqueando as seções de baixo.
    const fade = 1 - smooth(0.86, 1.0, progress.target);
    document.documentElement.dataset.hero = fade > 0.999 ? 'opaco' : '';
    canvas.style.opacity = String(fade);
    if (vignette) vignette.style.opacity = String(fade);
    if (grain) grain.style.opacity = String(0.07 * fade);
    if (fade > 0.001) {
      progress.current += (progress.target - progress.current) * 0.08;
      scrollBoost *= 0.92;
      applyScene(progress.current, t, dt);
      composer.render();
    }
    frameId = requestAnimationFrame(loop);
  }

  // ── scroll (Lenis + ScrollTrigger) ───────────────────────
  function bindScroll() {
    document.documentElement.style.scrollBehavior = 'auto';
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: false });
    lenis.on('scroll', (e) => {
      ScrollTrigger.update();
      scrollBoost = Math.min(2.5, scrollBoost + Math.abs(e.velocity) * 0.012);
    });
    anchorHandler = (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: 0, duration: 1.2 });
    };
    window.addEventListener('click', anchorHandler);
    // a barra de endereço do celular não deve recalcular os gatilhos no meio da rolagem
    ScrollTrigger.config({ ignoreMobileResize: true });
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    scrollTriggers.push(ScrollTrigger.create({
      trigger: wrapper,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 1,
      onUpdate: (self) => { progress.target = self.progress; },
    }));

    // textos: entram com fade + blur + subida, saem com blur
    // no celular sem blur: animar filter a cada quadro da rolagem pesa demais
    const blur = (px) => (isMobile() ? {} : { filter: `blur(${px}px)` });
    wrapper.querySelectorAll('.scrolly-section').forEach((section, i, all) => {
      const panel = section.querySelector('.scrolly-panel');
      const last = i === all.length - 1;
      const tl = gsap.timeline();
      tl.fromTo(panel, { opacity: 0, ...blur(14), y: 60 }, { opacity: 1, ...blur(0), y: 0, duration: 0.4, ease: 'power2.out' }, 0);
      if (!last) tl.to(panel, { opacity: 0, ...blur(12), y: -50, duration: 0.3, ease: 'power2.in' }, 0.7);
      scrollTriggers.push(ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        end: last ? 'top 25%' : 'bottom 15%',
        scrub: 1,
        animation: tl,
      }));
    });
  }

  onMount(() => {
    reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    init();

    const offResize = onViewportResize(() => resize());

    if (reducedMotion) {
      applyScene(0.3, 0, 0.016);
      composer.render();
      return () => {
        offResize();
        renderer.dispose();
      };
    }

    bindScroll();
    const onMouse = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !frameId) {
        clock.getDelta();
        frameId = requestAnimationFrame(loop);
      }
    };
    window.addEventListener('mousemove', onMouse, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    frameId = requestAnimationFrame(loop);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      offResize();
      window.removeEventListener('mousemove', onMouse);
      document.removeEventListener('visibilitychange', onVisibility);
      if (anchorHandler) window.removeEventListener('click', anchorHandler);
      scrollTriggers.forEach((st) => st.kill());
      scrollTriggers = [];
      gsap.ticker.remove(tickerCallback);
      lenis?.destroy();
      lenis = null;
      document.documentElement.style.scrollBehavior = '';
      delete document.documentElement.dataset.hero;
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

<div bind:this={wrapper} class="scrolly-wrapper">
  <div class="scrolly-fixed" aria-hidden="true">
    <canvas bind:this={canvas}></canvas>
    <div bind:this={vignette} class="scrolly-vignette"></div>
    <div bind:this={grain} class="scrolly-grain"></div>
  </div>

  <div class="scrolly-sections">
    {#each sentinels as section, i}
      <section class="scrolly-section scrolly-section--{section.side}">
        <div class="scrolly-panel">
          <span class="scrolly-kicker">{section.kicker}</span>
          <h2 class="scrolly-title">{@html section.title}</h2>
          <p class="scrolly-body">{section.body}</p>
          {#if section.buttons}
            <div class="scrolly-ctas">
              <a class="btn btn-primary" href={cta.primary.href}>{cta.primary.label}</a>
              <a class="btn btn-ghost" href={hero.primaryCta.href}>{hero.primaryCta.label}</a>
            </div>
          {/if}
        </div>
        {#if i === 0}
          <div class="hero-hint" aria-hidden="true">scroll</div>
        {/if}
      </section>
    {/each}
  </div>
</div>
