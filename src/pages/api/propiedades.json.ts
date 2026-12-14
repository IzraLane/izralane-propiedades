import type { APIRoute } from 'astro';
import { propiedadesPublicas, urlPropiedad, urlAbsoluta, fotoUrl, precioTexto, lugar, estiloDe, unidadesDisponibles, youtubeId, formasPago } from '../../lib/propiedades';

// Inventario en JSON para automatizaciones (n8n, WhatsApp, publicación en redes).
// Sin propiedades de ejemplo ni ocultas. Se regenera en cada publicación.
export const GET: APIRoute = async () => {
  const lista = (await propiedadesPublicas()).filter((p) => !p.data.ejemplo);
  const datos = lista.map((p) => {
    const d = p.data;
    return {
      ref: d.ref,
      id: p.id,
      estado: d.estado,
      operacion: d.operacion,
      etapa: d.etapa,
      entrega: d.entrega ?? null,
      tipo: d.tipo,
      zona: d.zona,
      desarrollo: d.desarrollo ?? null,
      lugar: lugar(p),
      precio: d.precio ?? null,
      moneda: d.moneda,
      precio_desde: d.precio_desde,
      precio_texto: { es: precioTexto(p, 'es'), en: precioTexto(p, 'en') },
      recamaras: d.recamaras ?? null,
      banos: d.banos ?? null,
      m2_construccion: d.m2_construccion ?? null,
      m2_terreno: d.m2_terreno ?? null,
      recamaras_hasta: d.recamaras_hasta ?? null,
      m2_construccion_hasta: d.m2_construccion_hasta ?? null,
      infonavit: d.infonavit,
      formas_pago: formasPago(p),
      estilo: estiloDe(p),
      unidades_disponibles: unidadesDisponibles(p).length,
      video: youtubeId(d.video),
      amenidades: d.amenidades,
      titulo: { es: d.es.titulo, en: d.en.titulo },
      resumen: { es: d.es.resumen, en: d.en.resumen },
      url: { es: urlAbsoluta(urlPropiedad('es', p.id)), en: urlAbsoluta(urlPropiedad('en', p.id)) },
      foto_portada: urlAbsoluta(fotoUrl(p.id, d.fotos[0], 1600)),
      fotos: d.fotos.map((f) => urlAbsoluta(fotoUrl(p.id, f, 1600))),
      publicada: d.publicada.toISOString().slice(0, 10),
    };
  });
  return new Response(JSON.stringify({ actualizado: new Date().toISOString(), total: datos.length, propiedades: datos }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
