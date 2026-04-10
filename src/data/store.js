export const categories = [
  { id: 'running', name: 'Running' },
  { id: 'training', name: 'Training' },
  { id: 'urban', name: 'Urban Motion' },
]

export const products = [
  {
    id: 'p001',
    slug: 'campera-pulse-zero',
    name: 'Campera Pulse Zero',
    category: 'running',
    price: 98990,
    originalPrice: 119990,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Volt'],
    image: '/products/campera-pulse-zero.svg',
    badge: 'Drop nuevo',
    description:
      'Campera liviana de alto contraste para salidas nocturnas, con cortes diagonales y look de circuito urbano.',
  },
  {
    id: 'p002',
    slug: 'top-rush-grid',
    name: 'Top Rush Grid',
    category: 'training',
    price: 48990,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Graphite', 'Coral'],
    image: '/products/top-rush-grid.svg',
    badge: 'Best seller',
    description:
      'Top de compresion media con textura grafica y soporte firme para sesiones intensas y entrenamiento funcional.',
  },
  {
    id: 'p003',
    slug: 'jogger-shadow-pace',
    name: 'Jogger Shadow Pace',
    category: 'urban',
    price: 76990,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Negro', 'Arena'],
    image: '/products/jogger-shadow-pace.svg',
    badge: 'Street fit',
    description:
      'Jogger tecnico con silueta relajada, tobillo ajustado y paneles listos para moverse del gym a la calle.',
  },
  {
    id: 'p004',
    slug: 'remera-core-impact',
    name: 'Remera Core Impact',
    category: 'training',
    price: 35990,
    originalPrice: 42990,
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Humo', 'Blanco'],
    image: '/products/remera-core-impact.svg',
    description:
      'Remera seca rapida con hombros marcados y grafica tonal. Pensada para repeticiones duras y uso diario.',
  },
  {
    id: 'p005',
    slug: 'calza-vector-flare',
    name: 'Calza Vector Flare',
    category: 'running',
    price: 55990,
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Volt', 'Negro'],
    image: '/products/calza-vector-flare.svg',
    badge: 'Reflective',
    description:
      'Calza de tiro alto con lineas reflectivas y cintura firme. Disenada para velocidad y presencia.',
  },
  {
    id: 'p006',
    slug: 'buzo-noise-block',
    name: 'Buzo Noise Block',
    category: 'urban',
    price: 82990,
    sizes: ['M', 'L', 'XL'],
    colors: ['Stone', 'Negro'],
    image: '/products/buzo-noise-block.svg',
    description:
      'Buzo premium de frente limpio y paneles geometricos, para una silueta urbana con energia deportiva.',
  },
]

export const featuredProducts = products.slice(0, 4)

export const benefits = [
  'Envios express a todo el pais',
  'Cambios gratis durante 30 dias',
  'Drop semanal con stock limitado',
]

export const testimonials = [
  {
    name: 'Mora V.',
    role: 'Runner nocturna',
    quote:
      'Se siente premium y agresivo a la vez. Salis a entrenar y ya parece parte del mood.',
  },
  {
    name: 'Julian R.',
    role: 'Coach de fuerza',
    quote:
      'La ropa banca sesiones pesadas pero tambien queda fuerte para todo el dia.',
  },
  {
    name: 'Uma P.',
    role: 'Street training',
    quote:
      'No parece una tienda generica. Tiene identidad y los productos se sienten editados.',
  },
]

export function findProductBySlug(slug) {
  return products.find((product) => product.slug === slug)
}
