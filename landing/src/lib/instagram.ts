// Últimos reels de Instagram, leídos al construir el sitio.
// Necesita la variable de entorno INSTAGRAM_TOKEN (token de larga duración de la API de Instagram,
// cuenta profesional). Se guarda en Cloudflare Pages → Settings → Variables, nunca en el repositorio.
// n8n reconstruye la landing cada día (deploy hook) y renueva el token antes de que caduque (60 días).
// Sin token, o si Instagram falla, la sección muestra espacios vacíos en modo previo y se oculta en producción.

export interface Reel {
  permalink: string;
  miniatura: string;
  texto: string;
}

export async function reels(max = 6): Promise<Reel[]> {
  const token = process.env.INSTAGRAM_TOKEN;
  if (!token) return [];
  try {
    const url = new URL('https://graph.instagram.com/me/media');
    url.searchParams.set('fields', 'media_type,media_product_type,permalink,thumbnail_url,caption,timestamp');
    url.searchParams.set('limit', '25');
    url.searchParams.set('access_token', token);
    const res = await fetch(url, { signal: AbortSignal.timeout(15000) });
    if (!res.ok) throw new Error(`Instagram respondió ${res.status}`);
    const { data = [] } = await res.json();
    return data
      .filter((m: any) => m.media_type === 'VIDEO' && m.thumbnail_url && m.permalink)
      .slice(0, max)
      .map((m: any) => ({
        permalink: m.permalink,
        miniatura: m.thumbnail_url,
        texto: String(m.caption ?? '').split('\n')[0].slice(0, 90),
      }));
  } catch (e) {
    console.warn('[instagram] sin reels:', (e as Error).message);
    return [];
  }
}
