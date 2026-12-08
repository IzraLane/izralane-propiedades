// Movimiento del sitio: scroll suave (Lenis), escenas fijas con progreso --p, palabras que se iluminan,
// parallax suave, aparición al entrar y cambio de tono de fondo. Un solo bucle rAF; nada se anima si
// el usuario pidió reducir movimiento.
import Lenis from 'lenis';

const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

export function iniciarMovimiento() {
  document.documentElement.classList.remove('sin-js');

  // Aparecer al entrar
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
    { rootMargin: '0px 0px -12% 0px' },
  );
  document.querySelectorAll('.rv').forEach((el) => io.observe(el));

  const escenas = [...document.querySelectorAll<HTMLElement>('[data-escena]')];
  const lentos = [...document.querySelectorAll<HTMLElement>('[data-vel]')];
  const tonos = [...document.querySelectorAll<HTMLElement>('[data-tono]')];
  const palabras = escenas.filter((s) => s.dataset.escena === 'frase').map((s) => [...s.querySelectorAll<HTMLElement>('.palabra')]);

  let pendiente = false;
  function cuadro() {
    pendiente = false;
    const H = innerHeight;
    let fi = 0;
    for (const s of escenas) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -H || r.top > 2 * H) continue;
      const p = clamp(-r.top / Math.max(1, r.height - H));
      s.style.setProperty('--p', p.toFixed(4));
      if (s.dataset.escena === 'frase') {
        const ps = palabras[fi++];
        const n = Math.round(p * 1.25 * ps.length);
        ps.forEach((w, i) => w.classList.toggle('on', i < n));
      }
    }
    if (!reducir && innerWidth > 760) {
      for (const a of lentos) {
        const r = a.getBoundingClientRect();
        if (r.bottom < 0 || r.top > H) continue;
        a.style.translate = a.classList.contains('in') ? `0 ${((r.top + r.height / 2 - H / 2) * +a.dataset.vel!).toFixed(1)}px` : '';
      }
    }
    const mitad = H / 2;
    let t = '';
    for (const d of tonos) {
      const r = d.getBoundingClientRect();
      if (r.top < mitad && r.bottom > mitad) t = d.dataset.tono!;
    }
    document.body.classList.toggle('tono-arena', t === 'arena');
    document.body.classList.toggle('tono-noche', t === 'noche');
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', pedir);
  cuadro();

  if (reducir) {
    palabras.flat().forEach((w) => w.classList.add('on'));
    return;
  }
  // Scroll suave con rueda/trackpad; en táctil se deja el nativo.
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, anchors: { offset: -56 } });
  const bucle = (t: number) => { lenis.raf(t); requestAnimationFrame(bucle); };
  requestAnimationFrame(bucle);
}
