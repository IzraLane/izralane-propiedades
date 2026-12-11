// Últimos reels de Instagram, leídos al construir el sitio.
// Necesita la variable de entorno INSTAGRAM_TOKEN, guardada como secreto en Cloudflare Pages
// (Settings → Variables and secrets), nunca en el repositorio.
//
// Token actual: usuario del sistema de Meta (app "Izra Lane Web", portfolio Izra Lane). No caduca.
// Se usa contra graph.facebook.com con el ID de la cuenta profesional de Instagram (no es secreto;
// se puede cambiar con INSTAGRAM_USER_ID). Si algún día se usa un token de "Instagram login" (empieza
// con "IG"), se consulta graph.instagram.com/me como antes.
// n8n solo llama cada día al deploy hook de Cloudflare Pages para traer los reels nuevos; no renueva nada.
// Sin token, o si Instagram falla, la sección muestra fotos del listado en modo previo y se oculta en producción.

export interface Reel {
  permalink: string;
  miniatura: string;
  texto: string;
}

const CAMPOS = 'media_type,media_product_type,permalink,thumbnail_url,caption,timestamp';
const VERSION = 'v23.0';

export async function reels(max = 6): Promise<Reel[]> {
  const token = process.env.INSTAGRAM_TOKEN?.trim();
  if (!token) return [];
  const usuario = process.env.INSTAGRAM_USER_ID ?? '17841459625154846';
  try {
    const url = token.startsWith('IG')
      ? new URL('https://graph.instagram.com/me/media')
      : new URL(`https://graph.facebook.com/${VERSION}/${usuario}/media`);
    url.searchParams.set('fields', CAMPOS);
    url.searchParams.set('limit', '25');
    url.searchParams.set('access_token', token);
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) {
      // El cuerpo de la Graph API explica el motivo (permiso, ID, token); nunca incluye el token.
      const detalle = (await res.text()).replaceAll(token, '***').slice(0, 400);
      throw new Error(`Instagram respondió ${res.status}: ${detalle}`);
    }
    const { data = [] } = await res.json();
    return data
      .filter((m: any) => m.media_type === 'VIDEO' && m.thumbnail_url && m.permalink)
      .slice(0, max)
      .map((m: any) => ({
        permalink: m.permalink,
        miniatura: m.thumbnail_url,
        texto: String(m.caption ?? '').split('\n')[0].slice(0, 220),
      }));
  } catch (e) {
    console.warn('[instagram] sin reels:', (e as Error).message);
    return [];
  }
}
