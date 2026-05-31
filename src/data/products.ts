export type CategoryId =
  | 'todos'
  | 'salsas'
  | 'ajies'
  | 'encurtidos'
  | 'condimentos'

export type ProductCategory = Exclude<CategoryId, 'todos'>

export type BadgeVariant =
  | 'mayor'
  | 'picante'
  | 'clasico'
  | 'suave'
  | 'parrilla'

export type Category = {
  id: CategoryId
  label: string
  accent: string
}

export type Product = {
  id: string
  name: string
  size: string
  boxPrice: number
  unitPrice: number
  pack: string
  note: string
  category: ProductCategory
  badge?: {
    label: string
    variant: BadgeVariant
  }
  image: string
  realPhoto?: string
  thumb?: string
}

export type CartItem = {
  productId: string
  quantity: number
}

export const MAX_CART_QUANTITY = 30
export const MIN_ORDER_TOTAL = 8000

const BOX_6_PACK = 'Caja x 6 u.'

const getUnitsPerBox = (pack: string): number => {
  const match = pack.match(/x\s*(\d+)/i)
  return match ? Number(match[1]) : 1
}

const usesSixUnitBox = (product: Omit<Product, 'boxPrice'>): boolean =>
  product.size === '800g' || /parriller[ao]/i.test(product.name)

const withBoxPrice = <T extends Omit<Product, 'boxPrice'>>(product: T): Product => {
  const pack = usesSixUnitBox(product) ? BOX_6_PACK : product.pack

  return {
    ...product,
    pack,
    boxPrice: product.unitPrice * getUnitsPerBox(pack),
  }
}

export const CATEGORIES: Category[] = [
  { id: 'todos',       label: 'Todos',       accent: 'bg-brand-navy' },
  { id: 'salsas',      label: 'Salsas',      accent: 'bg-brand-red' },
  { id: 'ajies',       label: 'Ajíes',       accent: 'bg-brand-orange' },
  { id: 'encurtidos',  label: 'Encurtidos',  accent: 'bg-brand-green' },
  { id: 'condimentos', label: 'Condimentos', accent: 'bg-brand-yellow' },
]

export const PRODUCTS: Product[] = [
  withBoxPrice({
    id: 'salsa-picante-1kg',
    name: 'Salsa Picante',
    size: '1kg',
    unitPrice: 2850,
    pack: 'Caja x 12 u.',
    note: 'Picor intenso',
    category: 'salsas',
    badge: { label: 'MAYOR VENTA', variant: 'mayor' },
    image: '/assets/products/4-only-1000g.png',
    realPhoto: '/assets/products/4-only-1000g.png',
    thumb: '/assets/products/4-only-1000g.png',
  }),
  withBoxPrice({
    id: 'salsa-picante-500',
    name: 'Salsa Picante',
    size: '500g',
    unitPrice: 1850,
    pack: 'Caja x 12 u.',
    note: 'Picor intenso',
    category: 'salsas',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/products/4-only-500g.png',
    realPhoto: '/assets/products/4-only-500g.png',
    thumb: '/assets/products/4-only-500g.png',
  }),
  withBoxPrice({
    id: 'aji-en-aceite-330',
    name: 'Ají en Aceite',
    size: '330g',
    unitPrice: 2150,
    pack: 'Caja x 12 u.',
    note: 'En aceite',
    category: 'ajies',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/products/14-only-330g.png',
    realPhoto: '/assets/products/14-only-330g.png',
    thumb: '/assets/products/14-only-330g.png',
  }),
  withBoxPrice({
    id: 'aji-en-aceite-800',
    name: 'Ají en Aceite',
    size: '800g',
    unitPrice: 3650,
    pack: 'Caja x 6 u.',
    note: 'En aceite',
    category: 'ajies',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/products/14-only-800g.png',
    realPhoto: '/assets/products/14-only-800g.png',
    thumb: '/assets/products/14-only-800g.png',
  }),
  withBoxPrice({
    id: 'morrones-vinagre-330',
    name: 'Morrones en Vinagre',
    size: '330g',
    unitPrice: 1950,
    pack: 'Caja x 12 u.',
    note: 'En vinagre',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/8.png',
    realPhoto: '/assets/products/8.png',
  }),
  withBoxPrice({
    id: 'ajies-rojos-330',
    name: 'Ajíes Rojos',
    size: '330g',
    unitPrice: 2250,
    pack: 'Caja x 12 u.',
    note: 'Ají rojo',
    category: 'ajies',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/products/10.png',
    realPhoto: '/assets/products/10.png',
  }),
  withBoxPrice({
    id: 'salsa-kitucho-500',
    name: 'Salsa Kitucho',
    size: '500g',
    unitPrice: 2350,
    pack: 'Caja x 12 u.',
    note: 'Formato familiar',
    category: 'salsas',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/products/5.png',
    realPhoto: '/assets/products/5.png',
  }),
  withBoxPrice({
    id: 'berenjenas-aceite-330',
    name: 'Berenjena',
    size: '330g',
    unitPrice: 2450,
    pack: 'Caja x 12 u.',
    note: 'Aceite y vinagre',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/15-only-330g.png',
    realPhoto: '/assets/products/15-only-330g.png',
    thumb: '/assets/products/15-only-330g.png',
  }),
  withBoxPrice({
    id: 'berenjenas-aceite-800',
    name: 'Berenjena',
    size: '800g',
    unitPrice: 3950,
    pack: 'Caja x 6 u.',
    note: 'Aceite y vinagre',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/15-only-800g.png',
    realPhoto: '/assets/products/15-only-800g.png',
    thumb: '/assets/products/15-only-800g.png',
  }),
  withBoxPrice({
    id: 'ajies-vinagre-330',
    name: 'Ajíes en Vinagre',
    size: '330g',
    unitPrice: 1950,
    pack: 'Caja x 12 u.',
    note: 'Suave',
    category: 'ajies',
    badge: { label: 'SUAVE', variant: 'suave' },
    image: '/assets/products/7-only-330g.png',
    realPhoto: '/assets/products/7-only-330g.png',
  }),
  withBoxPrice({
    id: 'condimento-parrillero-330',
    name: 'Condimento Parrillero',
    size: '330g',
    unitPrice: 2950,
    pack: 'Caja x 6 u.',
    note: 'Parrilla',
    category: 'condimentos',
    badge: { label: 'PARRILLA', variant: 'parrilla' },
    image: '/assets/products/6.png',
    realPhoto: '/assets/products/6.png',
  }),
  withBoxPrice({
    id: 'tomates-triturados-500',
    name: 'Tomates Triturados',
    size: '500g',
    unitPrice: 1990,
    pack: 'Caja x 12 u.',
    note: 'Para cocina',
    category: 'salsas',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/2-only-500g.png',
    realPhoto: '/assets/products/2-only-500g.png',
  }),
  withBoxPrice({
    id: 'tomates-triturados-1000',
    name: 'Tomates Triturados',
    size: '1000g',
    unitPrice: 3490,
    pack: 'Caja x 6 u.',
    note: 'Para cocina',
    category: 'salsas',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/2-only-1000g.png',
    realPhoto: '/assets/products/2-only-1000g.png',
  }),
  withBoxPrice({
    id: 'salsa-tomate-1000',
    name: 'Salsa de Tomate',
    size: '1000g',
    unitPrice: 5250,
    pack: 'Caja x 6 u.',
    note: 'Formato grande',
    category: 'salsas',
    image: '/assets/products/3-only-1000g.png',
    realPhoto: '/assets/products/3-only-1000g.png',
  }),
  withBoxPrice({
    id: 'salsa-tomate-500',
    name: 'Salsa de Tomate',
    size: '500g',
    unitPrice: 2850,
    pack: 'Caja x 12 u.',
    note: 'Formato mediano',
    category: 'salsas',
    image: '/assets/products/3-only-500g.png',
    realPhoto: '/assets/products/3-only-500g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-negras-330',
    name: 'Aceitunas Negras',
    size: '330g',
    unitPrice: 3980,
    pack: 'Caja x 12 u.',
    note: 'En salmuera',
    category: 'encurtidos',
    image: '/assets/products/1-only-330g.png',
    realPhoto: '/assets/products/1-only-330g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-negras-800',
    name: 'Aceitunas Negras',
    size: '800g',
    unitPrice: 5750,
    pack: 'Caja x 6 u.',
    note: 'En salmuera',
    category: 'encurtidos',
    image: '/assets/products/1-only-800g.png',
    realPhoto: '/assets/products/1-only-800g.png',
  }),
  withBoxPrice({
    id: 'kituchos-aceite-330',
    name: 'Kituchos en Aceite',
    size: '330g',
    unitPrice: 2950,
    pack: 'Caja x 12 u.',
    note: 'Ají rojo',
    category: 'ajies',
    badge: { label: 'PICANTE', variant: 'picante' },
    image: '/assets/products/9.png',
    realPhoto: '/assets/products/9.png',
  }),
  withBoxPrice({
    id: 'pickles-mixtos-330',
    name: 'Pickles Mixtos',
    size: '330g',
    unitPrice: 2750,
    pack: 'Caja x 12 u.',
    note: 'En vinagre',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/11-only-330g.png',
    realPhoto: '/assets/products/11-only-330g.png',
  }),
  withBoxPrice({
    id: 'pickles-mixtos-800',
    name: 'Pickles Mixtos',
    size: '800g',
    unitPrice: 4650,
    pack: 'Caja x 6 u.',
    note: 'En vinagre',
    category: 'encurtidos',
    badge: { label: 'CLÁSICO', variant: 'clasico' },
    image: '/assets/products/11-only-800g.png',
    realPhoto: '/assets/products/11-only-800g.png',
  }),
  withBoxPrice({
    id: 'salsa-criolla-330',
    name: 'Salsa Criolla',
    size: '330g',
    unitPrice: 3170,
    pack: 'Caja x 12 u.',
    note: 'Morrones en vinagre',
    category: 'condimentos',
    badge: { label: 'CRIOLLA', variant: 'parrilla' },
    image: '/assets/products/12.png',
    realPhoto: '/assets/products/12.png',
  }),
  withBoxPrice({
    id: 'antipasto-vegetal-330',
    name: 'Antipasto Vegetal',
    size: '330g',
    unitPrice: 3250,
    pack: 'Caja x 12 u.',
    note: 'Mix vegetal',
    category: 'encurtidos',
    image: '/assets/products/13.png',
    realPhoto: '/assets/products/13.png',
  }),
  withBoxPrice({
    id: 'aceitunas-rellenas-330',
    name: 'Aceitunas Verdes Rellenas',
    size: '330g',
    unitPrice: 4150,
    pack: 'Caja x 12 u.',
    note: 'Con morrón',
    category: 'encurtidos',
    image: '/assets/products/16-only-330g.png',
    realPhoto: '/assets/products/16-only-330g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-rellenas-800',
    name: 'Aceitunas Verdes Rellenas',
    size: '800g',
    unitPrice: 5980,
    pack: 'Caja x 6 u.',
    note: 'Con morrón',
    category: 'encurtidos',
    image: '/assets/products/16-only-800g.png',
    realPhoto: '/assets/products/16-only-800g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-descarozadas-330',
    name: 'Aceitunas Verdes Descarozadas',
    size: '330g',
    unitPrice: 4050,
    pack: 'Caja x 12 u.',
    note: 'Sin carozo',
    category: 'encurtidos',
    image: '/assets/products/17-only-330g.png',
    realPhoto: '/assets/products/17-only-330g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-descarozadas-800',
    name: 'Aceitunas Verdes Descarozadas',
    size: '800g',
    unitPrice: 5890,
    pack: 'Caja x 6 u.',
    note: 'Sin carozo',
    category: 'encurtidos',
    image: '/assets/products/17-only-800g.png',
    realPhoto: '/assets/products/17-only-800g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-verdes-330',
    name: 'Aceitunas Verdes',
    size: '330g',
    unitPrice: 3850,
    pack: 'Caja x 12 u.',
    note: 'En salmuera',
    category: 'encurtidos',
    image: '/assets/products/18-only-330g.png',
    realPhoto: '/assets/products/18-only-330g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-verdes-800',
    name: 'Aceitunas Verdes',
    size: '800g',
    unitPrice: 5650,
    pack: 'Caja x 6 u.',
    note: 'En salmuera',
    category: 'encurtidos',
    image: '/assets/products/18-only-800g.png',
    realPhoto: '/assets/products/18-only-800g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-fileteadas-330',
    name: 'Aceitunas Verdes Fileteadas',
    size: '330g',
    unitPrice: 4300,
    pack: 'Caja x 12 u.',
    note: 'Fileteadas',
    category: 'encurtidos',
    image: '/assets/products/19-only-330g.png',
    realPhoto: '/assets/products/19-only-330g.png',
  }),
  withBoxPrice({
    id: 'aceitunas-fileteadas-800',
    name: 'Aceitunas Verdes Fileteadas',
    size: '800g',
    unitPrice: 6250,
    pack: 'Caja x 6 u.',
    note: 'Fileteadas',
    category: 'encurtidos',
    image: '/assets/products/19-only-800g.png',
    realPhoto: '/assets/products/19-only-800g.png',
  }),
]

// Carrito de ejemplo (sólo visual en esta primera versión).
export const SAMPLE_CART: CartItem[] = [
  { productId: 'aji-en-aceite-330',    quantity: 2 },
  { productId: 'berenjenas-aceite-330', quantity: 1 },
  { productId: 'salsa-picante-1kg',     quantity: 1 },
]

export const formatARS = (value: number): string =>
  'ARS ' +
  new Intl.NumberFormat('es-AR', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value)
