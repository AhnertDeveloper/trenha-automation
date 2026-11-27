// Ajustes de desempenho para celular/tablet: o 3D com bloom em tela cheia
// pesa muito na GPU do aparelho e trava a rolagem.

export const isMobile = () =>
  window.matchMedia('(max-width: 1024px), (pointer: coarse)').matches;

// celular renderiza em 1x; desktop até 1.5x
export const pixelRatio = () => (isMobile() ? 1 : Math.min(window.devicePixelRatio, 1.5));

// No celular a barra de endereço some/aparece durante a rolagem e dispara `resize`
// só com mudança de altura. Recriar os buffers do 3D nessa hora dá um tranco,
// então só repassa o resize quando a largura muda ou a altura muda bastante.
export function onViewportResize(fn) {
  let w = window.innerWidth, h = window.innerHeight;
  const handler = () => {
    const nw = window.innerWidth, nh = window.innerHeight;
    if (isMobile() && nw === w && Math.abs(nh - h) < 160) return;
    w = nw; h = nh;
    fn();
  };
  window.addEventListener('resize', handler);
  return () => window.removeEventListener('resize', handler);
}
