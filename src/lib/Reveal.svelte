<script>
  // ═══════════════════════════════════════════════════════
  //  REVEAL — efeitos de entrada no scroll (os 4 atos do topo):
  //   • mount  — monta: fade + blur + subida + escala (01 · Sobre)
  //   • approach — gira e aproxima: entra com rotação 3D e se assenta (02 · Serviços)
  //   • explode — explode: entra com "estouro" + anel de choque (03 · Portfólio)
  //   • build  — constrói: varredura clip-path no painel + shimmer (04 · CTA)
  //  Respeita prefers-reduced-motion.
  //  Uso: <Reveal variant="approach" delay="160">…</Reveal>
  // ═══════════════════════════════════════════════════════

  let { children, delay = 0, class: cls = '', variant = 'mount' } = $props();
  let el;
  let visible = $state(false);

  $effect(() => {
    const node = el;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      visible = true;
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible = true;
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px 0px 0px' }
    );
    io.observe(node);
    return () => io.disconnect();
  });
</script>

<div
  bind:this={el}
  class="reveal reveal--{variant} {cls} {visible ? 'is-visible' : ''}"
  style="--delay:{delay}ms"
>
  {@render children()}
</div>
