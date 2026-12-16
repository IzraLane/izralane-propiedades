// Movimiento del sitio. Un solo bucle rAF para todo:
// - scroll suave (Lenis) con rueda/trackpad; en táctil, el nativo
// - escenas fijas con progreso --p (portada, frase, tres verbos, imagen que crece, proceso horizontal, materiales)
// - títulos que suben palabra por palabra [data-split], fotos que se descubren .cortina, aparición .rv
// - listas que se activan al pasar por el centro [data-lista] con su pila de fotos
// - barra de avance, cambio de tono de fondo, parallax suave [data-vel] y foto que sigue al cursor en Zonas
// Variante C (portada): la marca grande viaja a la cabecera [data-hueco], manifiesto que se enciende [data-ilumina],
// foto que se abre [data-abre], tres pasos fijos [data-pasos], filas que se encienden al centro en celular [data-centro],
// líneas que se deslizan [data-deriva], sello que gira [data-girar] y títulos con máscara (.mascara).
// Si el usuario pidió reducir movimiento, todo queda visible y quieto.
import Lenis from 'lenis';

const reducir = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const suave = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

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
  document.querySelectorAll<HTMLElement>('.mascara').forEach((el) => { if (!el.closest('[data-pasos], [data-apertura]')) io.observe(el); });
  setTimeout(() => raiz.classList.remove('carga'), 3200);

  // Filas que se encienden al cruzar el centro de la pantalla (servicios en celular)
  document.querySelectorAll<HTMLElement>('[data-centro]').forEach((lista) => {
    const filas = [...lista.children] as HTMLElement[];
    const o = new IntersectionObserver(
      (es) => es.forEach((e) => e.target.classList.toggle('act', e.isIntersecting && innerWidth <= 760)),
      { rootMargin: '-49.5% 0px -49.5% 0px' },
    );
    filas.forEach((f) => o.observe(f));
  });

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
    if (top && !document.body.classList.contains('menu-abierto')) {
      top.classList.toggle('claro', sobreFoto && y < finApertura);
      if (Math.abs(y - yAnt) > 6) {
        bajando = y > yAnt;
        // Con apertura, la cabecera no se esconde hasta que la marca llegó a su lugar.
        const umbral = apertura ? apertura.offsetTop + apertura.offsetHeight - H + H * 0.6 : H * 0.6;
        top.classList.toggle('oculto', bajando && y > umbral);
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

  // Portada: la marca grande (hueco al pie de la foto) viaja hasta el logo de la cabecera.
  const logo = document.querySelector<HTMLElement>('[data-logo]');
  const hueco = document.querySelector<HTMLElement>('[data-hueco]');
  const heroFoto = document.querySelector<HTMLElement>('[data-hero-foto]');
  const hero = document.querySelector<HTMLElement>('[data-hero]');
  let base = { x: 0, y: 0, w: 1 }, meta = { x: 0, y: 0, w: 1 };
  function medirMarca() {
    if (!logo || !hueco || !top) return;
    // Ancho y x sin redondeo (offsetWidth redondea y el cambio INTERIOR → logo se notaría); y por offsets porque la cabecera puede estar escondida.
    const prev = logo.style.transform;
    logo.style.transform = '';
    const lr = logo.getBoundingClientRect();
    logo.style.transform = prev;
    base = { x: lr.left, y: top.offsetTop + logo.offsetTop, w: lr.width || 1 };
    const r = hueco.getBoundingClientRect();
    meta = { x: r.left, y: r.top + scrollY, w: r.width };
  }
  // Portada híbrida (data-apertura): INTERIOR → INTERI en negro; al terminar, el logo toma el lugar exacto de INTERI (.hero__ancla).
  // Al bajar: la foto se abre como puerta (--a), la marca baja al hueco a todo el ancho y entra la portada (--b);
  // al soltar la escena fija, la marca viaja a la cabecera (--hp), como en la C.
  const ancla = document.querySelector<HTMLElement>('[data-ancla]');
  const mascarasHero = hero ? [...hero.querySelectorAll<HTMLElement>('.mascara')] : [];
  const cuerpo = document.body;
  if (apertura) {
    const lista = () => cuerpo.classList.add('marca-lista');
    if (reducir) lista();
    else {
      setTimeout(lista, 2350);
      addEventListener('scroll', lista, { once: true, passive: true });
    }
  }
  const salida = (t: number) => 1 - Math.pow(1 - t, 3);
  function marcaApertura() {
    if (!logo || !hueco || !hero || !ancla) return;
    const H = innerHeight;
    const r = hero.getBoundingClientRect();
    const largo = Math.max(1, hero.offsetHeight - H);
    const P = reducir ? 1 : clamp(-r.top / largo);
    const a = suave(clamp(P / 0.5));
    const b = clamp((P - 0.32) / 0.34);
    const hp = clamp((-r.top - largo) / (H * 0.6)); // con movimiento reducido la portada queda quieta y solo se desvanece al salir
    hero.style.setProperty('--a', a.toFixed(4));
    hero.style.setProperty('--b', b.toFixed(4));
    hero.style.setProperty('--hp', hp.toFixed(3));
    hero.classList.toggle('con-portada', b > 0.01 && hp < 0.45);
    cuerpo.classList.toggle('en-apertura', a < 0.4);
    mascarasHero.forEach((m) => m.classList.toggle('in', b > 0.2));
    if (heroFoto && !reducir) heroFoto.style.translate = hp > 0 && hp < 1 ? `0 ${(hp * H * 0.21).toFixed(1)}px` : '';
    if (hp >= 1 || reducir) { logo.style.transform = ''; return; }
    const rh = hueco.getBoundingClientRect();
    let x: number, y: number, w: number;
    if (hp <= 0) {
      const ra = ancla.getBoundingClientRect();
      const t = suave(clamp((P - 0.06) / 0.5));
      x = lerp(ra.left, rh.left, t); y = lerp(ra.top, rh.top, t); w = lerp(ra.width, rh.width, t);
    } else {
      const e = salida(hp);
      x = lerp(rh.left, base.x, e); y = lerp(rh.top, base.y, e); w = lerp(rh.width, base.w, e);
    }
    logo.style.transform = `translate(${(x - base.x).toFixed(2)}px, ${(y - base.y).toFixed(2)}px) scale(${(w / base.w).toFixed(4)})`;
  }

  function marca() {
    if (apertura) return marcaApertura();
    if (!logo || !hueco) return;
    const H = innerHeight;
    const p = reducir ? 1 : clamp(scrollY / (H * 0.6));
    if (hero) hero.style.setProperty('--hp', p.toFixed(3));
    if (heroFoto && !reducir) heroFoto.style.transform = scrollY < H * 1.2 ? `translate3d(0, ${(scrollY * 0.35).toFixed(1)}px, 0) scale(${(1 + p * 0.06).toFixed(4)})` : '';
    if (p >= 1) { logo.style.transform = ''; return; }
    const e = 1 - Math.pow(1 - p, 3);
    const x = lerp(meta.x, base.x, e), y = lerp(meta.y - scrollY, base.y, e), k = lerp(meta.w / base.w, 1, e);
    logo.style.transform = `translate(${(x - base.x).toFixed(2)}px, ${(y - base.y).toFixed(2)}px) scale(${k.toFixed(4)})`;
  }

  const iluminas = [...document.querySelectorAll<HTMLElement>('[data-ilumina]')].map((s) => ({ s, piezas: [...s.querySelectorAll<HTMLElement>('.pal, .capsula')] }));
  const abres = [...document.querySelectorAll<HTMLElement>('[data-abre]')];
  const pasos = [...document.querySelectorAll<HTMLElement>('[data-pasos]')].map((s) => ({
    s, items: [...s.querySelectorAll<HTMLElement>('.dist__pasos li[data-i]')], fotos: [...s.querySelectorAll<HTMLElement>('.dist__foto')],
    cuenta: s.querySelector<HTMLElement>('.dist__cuenta span'), indice: [...s.querySelectorAll<HTMLElement>('.dist__indice li')], barra: s.querySelector<HTMLElement>('.dist__barra'), ult: -2,
  }));
  const derivas = [...document.querySelectorAll<HTMLElement>('[data-deriva]')];
  const giros = [...document.querySelectorAll<HTMLElement>('[data-girar]')];

  function escenasC() {
    const H = innerHeight;
    for (const { s, piezas } of iluminas) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -H || r.top > 2 * H) continue;
      const p = reducir ? 1 : clamp((H * 0.82 - r.top) / Math.max(1, r.height * 0.62));
      const total = piezas.filter((x) => x.classList.contains('pal')).length;
      const n = Math.round(p * total);
      let k = 0, ant = false;
      for (const x of piezas) {
        if (x.classList.contains('pal')) { ant = k++ < n; x.classList.toggle('on', ant); }
        else x.classList.toggle('on', ant);
      }
    }
    let claro = false;
    for (const s of abres) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -H || r.top > 2 * H) continue;
      const p = reducir ? 1 : clamp(-r.top / Math.max(1, r.height - H) / 0.82);
      const e = suave(p);
      s.style.setProperty('--e', e.toFixed(4));
      s.classList.toggle('clara', e > 0.6);
      if (r.top <= 0 && r.bottom >= 80 && e > 0.6) claro = true;
    }
    if (top && !sobreFoto && !document.body.classList.contains('menu-abierto')) top.classList.toggle('claro', claro);
    for (const t of pasos) {
      const r = t.s.getBoundingClientRect();
      if (r.bottom < -H || r.top > 2 * H) continue;
      const p = clamp(-r.top / Math.max(1, r.height - H));
      t.barra?.style.setProperty('--p', p.toFixed(3));
      const n = reducir ? t.items.length - 1 : r.top > H * 0.45 ? -1 : Math.min(t.items.length - 1, Math.floor(p * t.items.length * 1.001));
      if (n !== t.ult) {
        t.ult = n;
        t.items.forEach((it, i) => { it.classList.toggle('act', i === n || reducir); it.classList.toggle('pas', !reducir && i < n); });
        t.indice.forEach((it, i) => it.classList.toggle('act', i === Math.max(0, n)));
        // Cada paso apunta a una foto (data-f); un paso sin foto propia conserva la anterior.
        const f = +(t.items[Math.max(0, n)]?.dataset.f ?? 0);
        t.fotos.forEach((el, i) => el.classList.toggle('act', i <= f));
        if (t.cuenta) t.cuenta.textContent = String(Math.max(0, n) + 1).padStart(2, '0');
      }
    }
    if (!reducir) {
      for (const d of derivas) {
        const r = d.getBoundingClientRect();
        if (r.bottom < 0 || r.top > H) continue;
        const o = (r.top + r.height / 2 - H / 2) / H;
        d.style.setProperty('--x', `${(+d.dataset.deriva! * o * innerWidth * (innerWidth > 760 ? 0.12 : 0.06)).toFixed(1)}px`);
      }
      for (const g of giros) g.style.setProperty('--giro', `${(scrollY * 0.12).toFixed(1)}deg`);
    }
  }

  function medirAbres() {
    for (const s of abres) {
      const fr = s.querySelector<HTMLElement>('.abre__frase'), a = s.querySelector<HTMLElement>('.abre__a'), b = s.querySelector<HTMLElement>('.abre__b');
      if (!fr || !a || !b) continue;
      const cs = getComputedStyle(fr);
      const W = fr.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const col = cs.flexDirection === 'column';
      const gap = parseFloat(cs.fontSize) * 0.12;
      const ja = col ? (W - a.offsetWidth) / 2 : (W - a.offsetWidth - b.offsetWidth) / 2 - gap;
      const jb = col ? (W - b.offsetWidth) / 2 : ja;
      s.style.setProperty('--ja', `${Math.max(0, ja).toFixed(1)}px`);
      s.style.setProperty('--jb', `${Math.max(0, jb).toFixed(1)}px`);
    }
  }

  function medir() {
    medirMarca();
    medirAbres();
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
    marca();
    escenasC();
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
    // El tono es el de la última sección cuyo borde superior ya pasó la mitad de la pantalla (sin saltos entre secciones).
    for (const d of tonos) {
      const r = d.getBoundingClientRect();
      if (r.top <= mitad) t = r.bottom > mitad || d === tonos[tonos.length - 1] ? d.dataset.tono! : t;
    }
    if (t === 'losa') t = 'arena';
    for (const k of ['arena', 'noche', 'selva', 'barro']) document.body.classList.toggle(`tono-${k}`, t === k);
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
