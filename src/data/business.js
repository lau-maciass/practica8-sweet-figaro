/**
 * ============================================================
 *  DATOS DEL NEGOCIO
 *  Edita este archivo para cambiar textos, horarios o contacto.
 *  Los componentes leen todo desde aquí.
 * ============================================================
 */

export const business = {
  name: 'Sweet Fígaro',
  category: 'Cafetería y postrería',
  city: 'Guadalajara, Jalisco',

  // Texto corto para el Hero
  heroText:
    'Postres fijos y de temporada recién horneados, café y bebidas, chilaquiles, baguettes y crepas. Todo se prepara al momento.',

  // Párrafos de la sección "Nosotros"
  about: [
    'Sweet Fígaro es una cafetería y postrería ubicada en Guadalajara, Jalisco. Ofrece postres fijos y de temporada recién horneados —como roles, galletas y panque de naranja—, además de café y bebidas, chilaquiles, baguettes y crepas.',
    'Todo se prepara al momento, en un ambiente acogedor y limpio, con música agradable y una decoración muy fotogénica llena de detalles de gatos y café.',
  ],

  // Rasgos destacados (tomados de la descripción del negocio)
  highlights: [
    { id: 'fresh', title: 'Recién horneado', text: 'Postres fijos y de temporada, preparados al momento.' },
    { id: 'cozy', title: 'Ambiente acogedor', text: 'Un espacio limpio y con música agradable.' },
    { id: 'photo', title: 'Muy fotogénico', text: 'Decoración con detalles de gatos y café.' },
    { id: 'pride', title: 'LGBTQ+ friendly', text: 'Un lugar amigable con la comunidad LGBTQ+.' },
  ],

  services: [
    {
      id: 'postres',
      name: 'Postres fijos y de temporada',
      description: 'Recién horneados, como roles, galletas y panque de naranja.',
      tags: ['Roles', 'Galletas', 'Panque de naranja'],
    },
    { id: 'cafe', name: 'Café y bebidas', description: 'Café y bebidas preparados al momento.' },
    { id: 'chilaquiles', name: 'Chilaquiles', description: 'Preparados al momento.' },
    { id: 'baguettes', name: 'Baguettes', description: 'Preparadas al momento.' },
    { id: 'crepas', name: 'Crepas', description: 'Preparadas al momento.' },
  ],

  rating: {
    score: 4.9,
    max: 5,
    reviews: 40,
    source: 'Google Maps',
    summary: 'Quienes lo visitan destacan sus postres, la atención y el ambiente.',
  },

  location: {
    street: 'Av. Isla Gomera 4116',
    neighborhood: 'Jardines del Sauz',
    postalCode: '44987',
    city: 'Guadalajara, Jal.',
    lat: 20.6254628,
    lng: -103.3944737,
  },

  // day: 0 = domingo … 6 = sábado (igual que Date.getDay())
  schedule: [
    { day: 1, label: 'Lunes', hours: '3:00 p.m. – 10:00 p.m.' },
    { day: 2, label: 'Martes', hours: null }, // null = cerrado
    { day: 3, label: 'Miércoles', hours: '3:00 p.m. – 10:00 p.m.' },
    { day: 4, label: 'Jueves', hours: '3:00 p.m. – 10:00 p.m.' },
    { day: 5, label: 'Viernes', hours: '3:00 p.m. – 10:00 p.m.' },
    { day: 6, label: 'Sábado', hours: '3:00 p.m. – 10:00 p.m.' },
    { day: 0, label: 'Domingo', hours: '9:00 a.m. – 3:00 p.m.' },
  ],

  contact: {
    phoneDisplay: '33 3389 4761',
    phoneHref: 'tel:+523333894761',
    instagramHandle: '@sweet.figaro',
    instagramUrl: 'https://www.instagram.com/Sweet.figaro',
  },
}

const { location } = business

export const fullAddress = `${location.street}, ${location.neighborhood}, ${location.postalCode} ${location.city}`

export const mapsLinks = {
  open: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`Sweet Fígaro, ${fullAddress}`)}`,
  directions: `https://www.google.com/maps/dir/?api=1&destination=${location.lat},${location.lng}`,
  // Mapa embebido público de Google Maps (no requiere clave API)
  embed: `https://maps.google.com/maps?q=${location.lat},${location.lng}&z=17&hl=es&output=embed`,
}

// Datos académicos del pie de página
export const academic = {
  student: 'LAURA MARIANA MACIAS GARCIA',
  subject: 'Desarrollo de aplicaciones web en la nube y móviles',
  teacher: 'Mtro. Zeus Cobián',
  logoFile: 'logo-cucei.png', // colócalo en public/logo-cucei.png
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'servicios', label: 'Menú' },
  { id: 'ubicacion', label: 'Ubicación' },
  { id: 'horarios', label: 'Horarios' },
  { id: 'contacto', label: 'Contacto' },
]
