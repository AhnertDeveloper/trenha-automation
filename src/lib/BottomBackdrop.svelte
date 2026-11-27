<script>
  import { onMount } from 'svelte';
  import { isMobile, pixelRatio, onViewportResize } from './device.js';
  import { ACESFilmicToneMapping, Clock, FogExp2, Group, PerspectiveCamera, Scene, Vector2, WebGLRenderer } from 'three';
  import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
  import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
  import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
  import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
  import { buildFibers, buildBinaryBands, buildStreaks, buildCore } from './tunnel.js';

  // ═══════════════════════════════════════════════════════
  //  BOTTOM BACKDROP — túnel 3D calmo, fixo, atrás de toda a
  //  página abaixo do scrollytelling. Mesmo desenho do topo
  //  (fibras de vidro, faixas de binário, rastros de luz,
  //  núcleo de partículas) com velocidade baixa e opacidade
  //  suave — a atmosfera do topo, sem o objeto MCP.
  // ═══════════════════════════════════════════════════════

  let canvas;
  let renderer, scene, camera, composer, bloom, clock;
  let frameId = null;
  let isVisible = true;
  let flowTime = 0;
  let ready = $state(false);
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

  const tunnelUniforms = { uTime: { value: 0 }, uOpacity: { value: 0.32 } };
  let streaks;
  let corePoints, coreGlow, coreGlowWarm;

  const clamp01 = (t) => Math.max(0, Math.min(1, t));
  const lerp = (a, b, t) => a + (b - a) * t;

  function applyFrame(t, dt) {
    const speed = 0.28;
    flowTime += dt * speed;
    tunnelUniforms.uTime.value = flowTime;

    const pos = streaks.lines.geometry.attributes.position.array;
    const d = streaks.data;
    const len = 0.7 + speed * 1.9;
    for (let i = 0; i < d.length / 4; i++) {
      let z = d[i * 4 + 2] + dt * d[i * 4 + 3] * speed * 22;
      if (z > 12) z = -95 + Math.random() * 10;
      d[i * 4 + 2] = z;
      const r = d[i * 4 + 1] * (0.25 + 0.75 * clamp01((z + 95) / 105));
      const x = Math.cos(d[i * 4]) * r, y = Math.sin(d[i * 4]) * r;
      pos.set([x, y, z, x * 0.97, y * 0.97, z - len * d[i * 4 + 3]], i * 6);
    }
    streaks.lines.geometry.attributes.position.needsUpdate = true;
    streaks.lines.material.opacity = 0.5;

    corePoints.rotation.z = t * 0.04;
    coreGlow.material.opacity = 0.14 + Math.sin(t * 0.8) * 0.02;
    coreGlowWarm.material.opacity = 0.22 + Math.sin(t * 1.2) * 0.06;

    mouse.x += (mouse.tx - mouse.x) * 0.05;
    mouse.y += (mouse.ty - mouse.y) * 0.05;
    camera.position.x = mouse.x * 1.2;
    camera.position.y = -mouse.y * 0.8;
    camera.lookAt(mouse.x * 0.4, -mouse.y * 0.25, -30);
    camera.rotateZ(mouse.x * -0.03 + Math.sin(t * 0.2) * 0.01);
  }

  let lite = false; // celular: sem bloom

  function init() {
    lite = isMobile();
    renderer = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(pixelRatio());
    renderer.setClearColor(0x02050a, 1);
    renderer.toneMapping = ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.72;

    scene = new Scene();
    scene.fog = new FogExp2(0x02050a, 0.006);
    camera = new PerspectiveCamera(58, 1, 0.1, 220);
    camera.position.set(0, 0, 9);

    const tunnel = new Group();
    scene.add(tunnel);
    buildFibers(tunnel, tunnelUniforms, { count: 36, tubeSegments: 120, radialSegments: 8, r0Min: 3.4, r0Range: 7.4, radiusRange: 0.06 });
    buildBinaryBands(tunnel, tunnelUniforms, { count: 10, r0Min: 4.6, r0Range: 7.4, tintAmberP: 0.18 });
    streaks = buildStreaks(tunnel, { count: 250, rMin: 0.9, rRange: 10, speedRange: 1.3, opacity: 0.38 });
    ({ corePoints, coreGlow, coreGlowWarm } = buildCore(tunnel, { count: 900, opacity: 0.6 }));

    composer = new EffectComposer(renderer);
    composer.addPass(new RenderPass(scene, camera));
    bloom = new UnrealBloomPass(new Vector2(1, 1), 0.42, 0.42, 0.62);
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
    bloom.resolution.set(w / (lite ? 4 : 2), h / (lite ? 4 : 2));
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function loop() {
    if (!isVisible) { frameId = null; return; }
    const dt = Math.min(clock.getDelta(), 0.05) || 0.016;
    const t = clock.getElapsedTime();
    // o hero é opaco e cobre este fundo: só desenha quando ele começa a sumir
    if (document.documentElement.dataset.hero !== 'opaco') {
      applyFrame(t, dt);
      if (lite) renderer.render(scene, camera); else composer.render();
    }
    frameId = requestAnimationFrame(loop);
  }

  onMount(() => {
    init();
    const offResize = onViewportResize(() => resize());

    const onMouse = (e) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    const onVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible && !frameId) {
        clock.getDelta();
        frameId = requestAnimationFrame(loop);
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      applyFrame(1, 0.016);
      composer.render();
    } else {
      frameId = requestAnimationFrame(loop);
    }
    const timeout = setTimeout(() => { ready = true; }, 80);

    return () => {
      clearTimeout(timeout);
      if (frameId) cancelAnimationFrame(frameId);
      offResize();
      window.removeEventListener('mousemove', onMouse);
      document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        const m = obj.material;
        if (m) (Array.isArray(m) ? m : [m]).forEach((x) => { x.map?.dispose(); x.dispose(); });
      });
      composer.dispose();
      renderer.dispose();
      renderer = null;
      scene = null;
    };
  });
</script>

<div class="bottom-backdrop" class:is-ready={ready} aria-hidden="true">
  <canvas bind:this={canvas}></canvas>
  <div class="bottom-scrim"></div>
</div>
