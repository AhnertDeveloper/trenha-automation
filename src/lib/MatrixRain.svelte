<script>
  import { onMount } from 'svelte';

  // ═══════════════════════════════════════════════════════
  //  EFEITO MATRIX — chuva de caracteres verdes (canvas).
  //  Usado no CTA (e pelo herói antigo) como chuva de caracteres.
  // ═══════════════════════════════════════════════════════

  let canvas;
  let ctx;
  let width, height, dpr;
  let columns = [];
  let raf = null;
  let lastTime = 0;
  let visible = true;
  // mix: japônico + alfanumérico — fica "hacker"
  const chars = 'アレリエロマミムメモヤタナハカニタラニャオサシスセソワンミニハテメモハアオマタナニタチミライマケルビデブモナサアレ 0123456789✓∞/$#%&@()<>[]{}=+—…{}?';

  let { opacity = 0.5, speed = 0.55, fontSize = 12, density = 14 } = $props();

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    initColumns();
  }

  function initColumns() {
    const colCount = Math.ceil(width / density);
    columns = Array.from({ length: colCount }, (_, i) => ({
      x: i * density + Math.random() * (density * 0.4),
      y: Math.random() * -height,
      length: 6 + Math.floor(Math.random() * 18),
      speed: speed + Math.random() * speed * 0.8,
      opacity: 0.25 + Math.random() * 0.75,
    }));
  }

  function resetColumn(col) {
    col.y = -col.length * fontSize;
    col.length = 6 + Math.floor(Math.random() * 22);
    col.speed = speed + Math.random() * speed * 0.9;
    col.opacity = 0.22 + Math.random() * 0.78;
    col.x = (Math.floor(Math.random() * (width / density)) * density) + Math.random() * (density * 0.4);
  }

  function tick(time) {
    if (!visible) {
      raf = null;
      return;
    }
    const dt = Math.min((time - lastTime) / 1000, 0.05) || 0.016;
    lastTime = time;

    ctx.clearRect(0, 0, width, height);

    for (const col of columns) {
      col.y += col.speed * 90 * dt;
      if (col.y - col.length * fontSize > height) resetColumn(col);

      for (let j = 0; j < col.length; j++) {
        const y = col.y - j * fontSize;
        if (y < 0 || y > height) continue;
        const isHead = j === 0;
        // gradiente de fade do "cauda"
        const frac = j / col.length;
        const alpha = col.opacity * (1 - frac) * (isHead ? 1 : 0.85);
        const glyph = chars.charAt(Math.floor(Math.random() * chars.length));

        ctx.fillStyle = isHead
          ? `rgba(220, 255, 240, ${alpha})` // cabeça: quase branco
          : `rgba(0, 255, 156, ${alpha * 0.85})`;
        ctx.font = `${isHead ? "700" : "400"} ${fontSize}px ui-monospace, Menlo, monospace`;
        ctx.fillText(glyph, col.x, y);
      }
    }

    raf = requestAnimationFrame(tick);
  }

  onMount(() => {
    resize();
    raf = requestAnimationFrame((t) => {
      lastTime = t;
      raf = requestAnimationFrame(tick);
    });

    const onResize = () => resize();
    const onVisibility = () => {
      visible = !document.hidden;
      if (visible && !raf) {
        lastTime = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    window.addEventListener('resize', onResize);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  });
</script>

<canvas bind:this={canvas} style="width:100%;height:100%;display:block;opacity:{opacity}" aria-hidden="true"></canvas>
