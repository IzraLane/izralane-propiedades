// Iconos de línea (24×24, trazo 1.4) para amenidades y datos de la ficha.
// Cada valor es el contenido de un <svg viewBox="0 0 24 24">. Si una amenidad no tiene icono, se usa un punto.

export const iconos: Record<string, string> = {
  alberca:
    '<path d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M8 14V5.5a2 2 0 0 1 4 0M16 14V5.5a2 2 0 0 0-4 0M8 9h8"/>',
  'alberca-privada':
    '<path d="M3 17c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 20.5c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M8 14V5.5a2 2 0 0 1 4 0M16 14V5.5a2 2 0 0 0-4 0M8 9h8"/>',
  jacuzzi:
    '<path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM7 9c0-1 1-1.5 1-2.5S7 5 7 4M12 9c0-1 1-1.5 1-2.5S12 5 12 4M17 9c0-1 1-1.5 1-2.5S17 5 17 4"/>',
  gimnasio: '<path d="M2.5 12h19M5 8v8M8 6.5v11M16 6.5v11M19 8v8"/>',
  rooftop: '<path d="M3 21h18M5 21V10l7-5 7 5v11M9 21v-5h6v5M3 10h18"/>',
  terraza: '<path d="M3 8h18M5 8l2-4h10l2 4M6 8v12M18 8v12M9 14h6M12 14v6"/>',
  balcon: '<path d="M4 3h16v10H4zM12 3v10M3 13h18M5 13v8M9 13v8M15 13v8M19 13v8M3 21h18"/>',
  jardin: '<path d="M12 21v-8M12 13c-4 0-6-3-6-7 4 0 6 3 6 7zM12 13c4 0 6-3 6-7-4 0-6 3-6 7zM5 21h14"/>',
  'vista-al-mar':
    '<path d="M3 15c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 19c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M12 4v2M6.5 6.5 8 8M17.5 6.5 16 8M8.5 11a3.5 3.5 0 0 1 7 0"/>',
  'frente-al-mar':
    '<path d="M3 15c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M3 19c1.5 0 1.5-1 3-1s1.5 1 3 1 1.5-1 3-1 1.5 1 3 1 1.5-1 3-1 1.5 1 3 1M12 4v2M6.5 6.5 8 8M17.5 6.5 16 8M8.5 11a3.5 3.5 0 0 1 7 0"/>',
  'vista-a-la-selva':
    '<path d="M7 21v-5M17 21v-7M7 16c-3 0-4-2.5-4-5 0-2 1.5-3.5 4-3.5s4 1.5 4 3.5c0 2.5-1 5-4 5zM17 14c-2.5 0-3.5-2-3.5-4.5S15 4 17 4s3.5 3 3.5 5.5S19.5 14 17 14zM2 21h20"/>',
  seguridad: '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6zM9 12l2 2 4-4"/>',
  'acceso-controlado': '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8 7.5 9.5 4.3-1.5 7.5-5 7.5-9.5V6zM9 12l2 2 4-4"/>',
  amueblado: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3M3 11h18v6H3zM5 17v3M19 17v3"/>',
  'cocina-equipada': '<path d="M4 3h16v18H4zM4 9h16M8 6h.01M11 6h.01M8 13v4M12 12h4v5h-4z"/>',
  'aire-acondicionado': '<path d="M3 5h18v7H3zM6 9h12M8 15c0 1-1 1.5-1 2.5S8 19 8 20M12 15c0 1-1 1.5-1 2.5s1 1.5 1 2.5M16 15c0 1-1 1.5-1 2.5s1 1.5 1 2.5"/>',
  'internet-incluido': '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01"/>',
  elevador: '<path d="M5 3h14v18H5zM12 3v18M8.5 10 10 8.5l1.5 1.5M12.5 14l1.5 1.5 1.5-1.5"/>',
  estacionamiento: '<path d="M4 4h16v16H4zM10 16V8h3a2.5 2.5 0 0 1 0 5h-3"/>',
  'pet-friendly':
    '<path d="M12 20c-3 0-5-1.5-5-3.5S9 12 12 12s5 2.5 5 4.5-2 3.5-5 3.5zM5.5 11.5a1.8 2.2 0 1 0 0-.01M18.5 11.5a1.8 2.2 0 1 0 0-.01M9 7a1.8 2.2 0 1 0 0-.01M15 7a1.8 2.2 0 1 0 0-.01"/>',
  golf: '<path d="M8 21V3l8 3.5L8 10M4 21h12"/>',
  'casa-club': '<path d="M3 11 12 4l9 7M5 9.5V20h14V9.5M10 20v-6h4v6"/>',
  spa: '<path d="M12 20c-4 0-8-2.5-8-7 3 0 6 1.5 8 4 2-2.5 5-4 8-4 0 4.5-4 7-8 7zM12 17c-1.5-2-2-4-2-6 0-2.5 1-5 2-7 1 2 2 4.5 2 7 0 2-.5 4-2 6z"/>',
  yoga: '<path d="M12 6.5a1.8 1.8 0 1 0 0-.01M4 20h16M7 20l5-3 5 3M12 17v-6M7 12l5-1 5 1"/>',
  cowork: '<path d="M4 5h16v11H4zM2 19h20M10 16v3M14 16v3"/>',
  padel: '<path d="M10 4a6 6 0 0 1 6 6c0 3.3-2.7 5-6 5s-6-1.7-6-5a6 6 0 0 1 6-6zM10 15v6M19 17.5a1.5 1.5 0 1 0 0-.01"/>',
  tenis: '<path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM4 7c3 1.5 4.5 3 4.5 5S7 15.5 4 17M20 7c-3 1.5-4.5 3-4.5 5s1.5 3.5 4.5 5"/>',
  asadores: '<path d="M4 10h16a8 8 0 0 1-16 0zM8 18l-2 3M16 18l2 3M9 7c0-1 1-1.5 1-2.5M13 7c0-1 1-1.5 1-2.5"/>',
  'juegos-infantiles': '<path d="M5 21V6l5-3 5 3v15M5 10h10M15 12l5 9M8 14h4"/>',
  cenote: '<path d="M3 9c3-3 15-3 18 0M5 9v4c0 4 3 7 7 7s7-3 7-7V9M8 15c1 .7 2.5 1 4 1s3-.3 4-1"/>',
  bodega: '<path d="M3 8l9-5 9 5v13H3zM7 21v-9h10v9M7 15h10M7 18h10"/>',
  'club-de-playa': '<path d="M12 21V9M4 9a8 5 0 0 1 16 0zM3 21h18"/>',
  'acceso-a-playa': '<path d="M12 21V9M4 9a8 5 0 0 1 16 0zM3 21h18"/>',
  'paneles-solares': '<path d="M3 14h18l-2-8H5zM7.5 6 6.5 14M12 6v8M16.5 6l1 8M4 10h16M12 14v6M8 20h8"/>',
};

/** Contenido del SVG de una amenidad, o null si no tiene icono. */
export const icono = (clave: string) => iconos[clave] ?? null;
