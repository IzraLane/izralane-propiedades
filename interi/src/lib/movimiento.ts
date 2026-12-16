// Movimiento del sitio. Un solo bucle rAF para todo:
// - scroll suave (Lenis) con rueda/trackpad; en táctil, el nativo
// - escenas fijas con progreso --p (portada, frase, tres verbos, imagen que crece, proceso horizontal, materiales)
// - títulos que suben palabra por palabra [data-split], fotos que se descubren .cortina, aparición .rv
// - listas que se activan al pasar por el centro [data-lista] con su pila de fotos
// - barra de avance, cambio de tono de fondo, parallax suave [data-vel] y foto que sigue al cursor en Zonas
// Si el usuario pidió reducir movimiento, todo queda visible y quieto.
import Lenis from 'lenis';

const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number) => Math.max(0, Math.min(1, v));

// Parte un título en palabras envueltas para que suban una por una. El texto sigue en el HTML (SEO).
function partir(el: HTMLElement) {
  let i = 0;
  const recorrer = (n: Node) => {
    [...n.childNodes].forEach((c) => {
      if (c.nodeType === 3) {
        const frag = document.createDocumentFragment();
        c.textContent!.split(/(\s+)/).forEach((w) => {
          if (!w) return;
          if (/^\s+$/.test(w)) return void frag.append(document.createTextNode(' '));
          const caja = document.createElement('span');
          caja.className = 'pz';
          const s = document.createElement('span');
          s.textContent = w;
          s.style.setProperty('--i', String(i++));
          caja.append(s);
          frag.append(caja);
        });
        c.replaceWith(frag);
      } else if (c.nodeType === 1 && !(c as HTMLElement).classList.contains('sr')) recorrer(c);
    });
  };
  recorrer(el);
}

export function iniciarMovimiento() {
  const raiz = document.documentElement;
  raiz.classList.remove('sin-js');
  const ancho = () => innerWidth > 760;

  if (!reducir) document.querySelectorAll<HTMLElement>('[data-split]').forEach(partir);

  // Aparecer al entrar
  // Aparece al entrar; si sale por abajo (al subir) se reinicia, para que bajar y subir siempre se sienta vivo.
  const io = new IntersectionObserver(
    (es) => es.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('in');
      else if (!reducir && e.boundingClientRect.top > innerHeight * 0.5) e.target.classList.remove('in');
    }),
    { rootMargin: '0px 0px -10% 0px' },
  );
  document.querySelectorAll('.rv, [data-split], .cortina, .traza, .etiqueta, .capitulo').forEach((el) => io.observe(el));

  // Cabecera: clara sobre la foto de portada, se esconde al bajar y vuelve al subir.
  const top = document.querySelector<HTMLElement>('.top');
  const sobreFoto = document.body.hasAttribute('data-sobre-foto');
  const contacto = document.getElementById('contacto');
  const pie = document.querySelector<HTMLElement>('.pie');
  const apertura = document.querySelector<HTMLElement>('[data-apertura]');
  let yAnt = scrollY, bajando = false, quieto: number | undefined;
  function cabecera() {
    const y = scrollY, H = innerHeight;
    const finApertura = apertura ? apertura.offsetTop + apertura.offsetHeight - H * 1.05 : H * 0.92 - 64;
    document.body.classList.toggle('en-apertura', !!apertura && y < H * 0.5);
    if (top && !document.body.classList.contains('menu-abierto')) {
      top.classList.toggle('claro', sobreFoto && y < finApertura);
      if (Math.abs(y - yAnt) > 6) {
        bajando = y > yAnt;
        top.classList.toggle('oculto', bajando && y > H * 0.6);
        yAnt = y;
      }
    }
    // Botón flotante: solo al subir o al detenerse, nunca mientras el pulgar baja la página.
    const fin = [contacto, pie].some((el) => el && el.getBoundingClientRect().top < H * 0.9);
    const listo = y > (apertura ? finApertura : H * 0.8) && !fin;
    document.body.classList.toggle('con-flota', listo && !bajando);
    clearTimeout(quieto);
    if (listo && bajando) quieto = window.setTimeout(() => document.body.classList.add('con-flota'), 1100);
  }

  // Cintas que corren solas y se aceleran (o cambian de sentido) con el scroll.
  const cintas = [...document.querySelectorAll<HTMLElement>('[data-cinta]')].map((c) => ({ c, x: 0 }));
  let yCinta = scrollY;

  // Tarjetas apiladas: la de abajo se encoge y oscurece cuando la siguiente la cubre.
  const pilas = [...document.querySelectorAll<HTMLElement>('[data-apilar]')].map((c) => [...c.querySelectorAll<HTMLElement>('.tarjeta')]);
  // Líneas de tiempo: la línea se llena y cada paso se enciende al cruzar el 60 % de la pantalla.
  const lineas = [...document.querySelectorAll<HTMLElement>('[data-linea]')].map((l) => ({ l, pasos: [...l.querySelectorAll<HTMLElement>('[data-paso]')] }));

  // Listas que se activan al cruzar el centro de la pantalla (servicios)
  document.querySelectorAll<HTMLElement>('[data-lista]').forEach((lista) => {
    const items = [...lista.querySelectorAll<HTMLElement>('[data-i]')];
    const capas = [...lista.querySelectorAll<HTMLElement>('.capa')];
    const activar = (n: number) => {
      items.forEach((it, i) => it.classList.toggle('act', i === n));
      capas.forEach((c, i) => c.classList.toggle('act', i <= n));
    };
    activar(0);
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && activar(+(e.target as HTMLElement).dataset.i!)),
      { rootMargin: '-48% 0px -48% 0px' },
    );
    items.forEach((it) => o.observe(it));
  });

  const escenas = [...document.querySelectorAll<HTMLElement>('[data-escena]')];
  const lentos = [...document.querySelectorAll<HTMLElement>('[data-vel]')];
  const tonos = [...document.querySelectorAll<HTMLElement>('[data-tono]')];
  const palabras = new Map(escenas.filter((s) => s.dataset.escena === 'frase').map((s) => [s, [...s.querySelectorAll<HTMLElement>('.palabra')]]));
  const tres = escenas.filter((s) => s.dataset.escena === 'tres').map((s) => ({
    s, items: [...s.querySelectorAll<HTMLElement>('[data-i]')], capas: [...s.querySelectorAll<HTMLElement>('.capa')], num: s.querySelector<HTMLElement>('.tres__num b'), ult: -1,
  }));
  const pistas = escenas.filter((s) => s.dataset.escena === 'horiz');

  function medir() {
    for (const s of pistas) {
      const p = s.querySelector<HTMLElement>('.pista');
      const vale = ancho() || s.hasAttribute('data-movil');
      s.style.setProperty('--dist', vale && p ? `${Math.max(0, p.scrollWidth - innerWidth)}px` : '0px');
    }
  }

  let pendiente = false;
  function cuadro() {
    pendiente = false;
    const H = innerHeight;
    cabecera();
    for (const cartas of pilas) {
      for (let i = 0; i < cartas.length - 1; i++) {
        const a = cartas[i].getBoundingClientRect(), b = cartas[i + 1].getBoundingClientRect();
        const q = clamp(1 - (b.top - a.top) / Math.max(1, a.height));
        cartas[i].style.setProperty('--q', q.toFixed(3));
      }
    }
    for (const { l, pasos } of lineas) {
      const r = l.getBoundingClientRect();
      l.style.setProperty('--p', clamp((H * 0.6 - r.top) / Math.max(1, r.height)).toFixed(4));
      pasos.forEach((p) => p.classList.toggle('on', p.getBoundingClientRect().top < H * 0.6));
    }
    const max = raiz.scrollHeight - H;
    raiz.style.setProperty('--avance', (max > 0 ? clamp(scrollY / max) : 0).toFixed(4));
    for (const s of escenas) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -H || r.top > 2 * H) continue;
      const p = clamp(-r.top / Math.max(1, r.height - H));
      s.style.setProperty('--p', p.toFixed(4));
      const ps = palabras.get(s);
      if (ps) {
        const n = Math.round(p * 1.3 * ps.length);
        ps.forEach((w, i) => w.classList.toggle('on', i < n));
      }
    }
    for (const t of tres) {
      const p = +(t.s.style.getPropertyValue('--p') || 0);
      const n = Math.min(t.items.length - 1, Math.floor(p * t.items.length * 1.02));
      if (n !== t.ult) {
        t.ult = n;
        t.items.forEach((it, i) => { it.classList.toggle('act', i === n); it.classList.toggle('pas', i < n); });
        t.capas.forEach((c, i) => c.classList.toggle('act', i <= n));
        if (t.num) t.num.textContent = String(n + 1).padStart(2, '0');
      }
    }
    if (!reducir && ancho()) {
      for (const a of lentos) {
        const r = a.getBoundingClientRect();
        if (r.bottom < 0 || r.top > H) continue;
        a.style.translate = `0 ${((r.top + r.height / 2 - H / 2) * +a.dataset.vel!).toFixed(1)}px`;
      }
    }
    const mitad = H / 2;
    let t = '';
    for (const d of tonos) {
      const r = d.getBoundingClientRect();
      if (r.top < mitad && r.bottom > mitad) t = d.dataset.tono!;
    }
    document.body.classList.toggle('tono-losa', t === 'losa' || t === 'arena');
    document.body.classList.toggle('tono-noche', t === 'noche');
  }
  const pedir = () => { if (!pendiente) { pendiente = true; requestAnimationFrame(cuadro); } };
  addEventListener('scroll', pedir, { passive: true });
  addEventListener('resize', () => { medir(); pedir(); });
  addEventListener('load', () => { medir(); pedir(); });
  medir();
  cuadro();

  // Rieles: arrastrar con el mouse y barra de avance
  document.querySelectorAll<HTMLElement>('[data-riel]').forEach((riel) => {
    const barra = riel.parentElement?.querySelector<HTMLElement>('.riel__avance');
    const marcar = () => barra?.style.setProperty('--r', String(clamp(riel.scrollLeft / Math.max(1, riel.scrollWidth - riel.clientWidth))));
    riel.addEventListener('scroll', marcar, { passive: true });
    marcar();
    let x0 = 0, s0 = 0, arrastra = false;
    riel.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || (e.target as HTMLElement).closest('a')) return;
      arrastra = true; x0 = e.clientX; s0 = riel.scrollLeft; riel.classList.add('arrastra'); riel.setPointerCapture(e.pointerId);
    });
    riel.addEventListener('pointermove', (e) => { if (arrastra) riel.scrollLeft = s0 - (e.clientX - x0); });
    const soltar = () => { arrastra = false; riel.classList.remove('arrastra'); };
    riel.addEventListener('pointerup', soltar);
    riel.addEventListener('pointercancel', soltar);
  });

  if (reducir) {
    [...palabras.values()].flat().forEach((w) => w.classList.add('on'));
    return;
  }

  // Foto que sigue al cursor en la lista de zonas (solo mouse)
  const ojo = document.querySelector<HTMLElement>('.ojo');
  const seguir = { x: 0, y: 0, tx: 0, ty: 0, vivo: false };
  if (ojo && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const img = ojo.querySelector('img')!;
    document.querySelectorAll<HTMLElement>('[data-ojo]').forEach((f) => {
      f.addEventListener('pointerenter', (e) => {
        img.src = f.dataset.ojo!;
        if (!seguir.vivo) { seguir.x = seguir.tx = e.clientX; seguir.y = seguir.ty = e.clientY; }
        seguir.vivo = true; ojo.classList.add('vis');
      });
      f.addEventListener('pointerleave', () => { seguir.vivo = false; ojo.classList.remove('vis'); });
      f.addEventListener('pointermove', (e) => { seguir.tx = e.clientX; seguir.ty = e.clientY; });
    });
  }

  // Scroll suave con rueda/trackpad; en táctil se deja el nativo.
  const lenis = new Lenis({ lerp: 0.085, smoothWheel: true, anchors: { offset: -56 } });
  const bucle = (t: number) => {
    lenis.raf(t);
    if (cintas.length) {
      const v = scrollY - yCinta; yCinta = scrollY;
      for (const k of cintas) {
        const w = k.c.scrollWidth / 2 || 1;
        k.x -= 0.35 + Math.max(-40, Math.min(40, v)) * 0.6;
        if (k.x <= -w) k.x += w; if (k.x > 0) k.x -= w;
        k.c.style.transform = `translate3d(${k.x.toFixed(1)}px,0,0)`;
      }
    }
    if (ojo && (seguir.vivo || ojo.classList.contains('vis'))) {
      seguir.x += (seguir.tx - seguir.x) * 0.14;
      seguir.y += (seguir.ty - seguir.y) * 0.14;
      ojo.style.transform = `translate3d(${seguir.x.toFixed(1)}px, ${seguir.y.toFixed(1)}px, 0) translate(-50%, -50%)`;
    }
    requestAnimationFrame(bucle);
  };
  requestAnimationFrame(bucle);
}
