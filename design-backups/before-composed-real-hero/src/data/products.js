// Catálogo para la tienda Orselli Hnos.
// Las imágenes corresponden a recortes reales del mockup de referencia
// (ver scripts/crop-assets.cjs) guardados en /public/assets.

export const CATEGORIES = [
  { id: 'todos',       label: 'Todos',       accent: 'bg-brand-navy' },
  { id: 'salsas',      label: 'Salsas',      accent: 'bg-brand-red' },
  { id: 'ajies',       label: 'Ajíes',       accent: 'bg-brand-orange' },
  { id: 'encurtidos',  label: 'Encurtidos',  accent: 'bg-brand-green' },
  { id: 'condimentos', label: 'Condimentos', accent: 'bg-brand-yellow' },
]

export const PRODUCTS = [
  {
    id: 'salsa-picante-1kg',
    name: 'Salsa Picante',
    size: '1kg',
    price: 2850,
    pack: 'Caja x 12 u.',
    note: 'Picor intenso',
    category: 'salsas',
    badge: { label: 'MAYOR VENTA', variant: 'mayor' },
    image: '/assets/p-salsa-picante.png',
    realPhoto: '/assets/real_refs/orselli-salsa-picante-real.webp',
    thumb: '/assets/cart-salsa-picante.png',
  },
  {
    id: 'aji-en-aceite-330',
    name: 'Ají en Aceite',
    size: '330g',
    price: 2150,
    pack: 'Caja x 12 u.',
    note: 'En aceite',
    category: 'ajies',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/p-aji-aceite.png',
    realPhoto: '/assets/real_refs/orselli-aji-aceite-real.webp',
    thumb: '/assets/cart-aji-aceite.png',
  },
  {
    id: 'morrones-vinagre-330',
    name: 'Morrones en Vinagre',
    size: '330g',
    price: 1950,
    pack: 'Caja x 12 u.',
    note: 'En vinagre',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/p-morrones.png',
    realPhoto: '/assets/real_refs/orselli-morrones-real.webp',
  },
  {
    id: 'ajies-kitucho-330',
    name: 'Ajíes Kitucho',
    size: '330g',
    price: 2250,
    pack: 'Caja x 12 u.',
    note: 'Ají rojo',
    category: 'ajies',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/p-ajies-kitucho.png',
  },
  {
    id: 'salsa-aji-kitucho-500',
    name: 'Salsa Ají Kitucho',
    size: '500g',
    price: 2350,
    pack: 'Caja x 12 u.',
    note: 'Formato familiar',
    category: 'salsas',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/p-salsa-kitucho.png',
  },
  {
    id: 'berenjenas-aceite-330',
    name: 'Berenjenas en Aceite',
    size: '330g',
    price: 2450,
    pack: 'Caja x 12 u.',
    note: 'Receta clásica',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/p-berenjenas.png',
    thumb: '/assets/cart-berenjenas.png',
  },
  {
    id: 'aji-vinagre-330',
    name: 'Ají en Vinagre',
    size: '330g',
    price: 1950,
    pack: 'Caja x 12 u.',
    note: 'Suave',
    category: 'ajies',
    badge: { label: 'SUAVE', variant: 'suave' },
    image: '/assets/p-aji-vinagre.png',
  },
  {
    id: 'condimento-parrillero-365',
    name: 'Condimento Parrillero',
    size: '365ml',
    price: 2950,
    pack: 'Caja x 6 u.',
    note: 'Parrilla',
    category: 'condimentos',
    badge: { label: 'PARRILLA', variant: 'parrilla' },
    image: '/assets/p-condimento.png',
  },
]

// Carrito de ejemplo (sólo visual en esta primera versión).
export const SAMPLE_CART = [
  { productId: 'aji-en-aceite-330',    quantity: 2 },
  { productId: 'berenjenas-aceite-330', quantity: 1 },
  { productId: 'salsa-picante-1kg',     quantity: 1 },
]

export const formatARS = (value) =>
  'ARS ' +
  new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value)
