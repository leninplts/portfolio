export type Project = {
  title: string;
  categories: string[];
  label: string;
  description: string;
  thumb: string | null;
  thumbPosition?: string;
  gallery: { src: string | null; label: string }[];
};

export const filters = [
  'Todos',
  'Diseño web',
  'Desarrollo web',
  'E-commerce',
  'App móvil',
  'UI/UX',
  'Branding',
  'Diseño gráfico',
];

export const projects: Project[] = [
  {
    title: 'ARQCALI — Inmobiliaria',
    categories: ['Diseño web'],
    label: 'Diseño & Desarrollo web',
    description: 'Sitio web inmobiliario para venta y financiamiento de lotes.',
    thumb: '/imagenes/arqcali/01-inicio.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/arqcali/01-inicio.png',
        label: 'Página de inicio — hero, beneficios y testimonios',
      },
      {
        src: '/imagenes/arqcali/02-proyecto.png',
        label: 'Detalle de proyecto — galería, ubicación y financiamiento',
      },
      {
        src: '/imagenes/arqcali/03-cotizar.png',
        label: 'Cotización y contacto — formulario de captación',
      },
      {
        src: '/imagenes/arqcali/04-proyectos.png',
        label: 'Mapa de proyectos — exploración por región',
      },
    ],
  },
  {
    title: 'ARQCALI — Vista Previa',
    categories: ['Diseño web'],
    label: 'Diseño & Desarrollo web',
    description:
      'Vista previa extendida del sitio con home completa, proyectos, visor de lotes y recursos para inversores.',
    thumb: '/imagenes/arqcali_preview/01-inicio.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/arqcali_preview/01-inicio.png',
        label: 'Home completa — hero, proyectos, visor y sección de noticias',
      },
    ],
  },
  {
    title: 'PTC Tours',
    categories: ['Diseño web', 'E-commerce'],
    label: 'E-commerce',
    description:
      'Plataforma de reserva de tours y experiencias en Perú, Bolivia y Ecuador.',
    thumb: '/imagenes/ptc/01-inicio.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/ptc/01-inicio.png',
        label: 'Inicio — hero de destinos y experiencias destacadas',
      },
      {
        src: '/imagenes/ptc/02-destinos.png',
        label: 'Mapa de destinos — exploración interactiva por región',
      },
      {
        src: '/imagenes/ptc/03-detalles-tour.png',
        label: 'Detalle de tour — galería, itinerario y reserva',
      },
      {
        src: '/imagenes/ptc/04-paquetes.png',
        label: 'Paquetes — programas y combos de viaje',
      },
    ],
  },
  {
    title: 'PTC Tours Preview',
    categories: ['UI/UX'],
    label: 'UI/UX Design',
    description:
      'Rediseño de la experiencia de reserva de tours con foco en conversión.',
    thumb: '/imagenes/ptc_v2/01-inicio.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/ptc_v2/01-inicio.png',
        label: 'Nueva home — diseño limpio y navegación por destinos',
      },
      {
        src: '/imagenes/ptc_v2/02-proyecto.png',
        label: 'Ficha de tour — información detallada y CTA de reserva',
      },
    ],
  },
  {
    title: 'TADI — Web',
    categories: ['Diseño web', 'Desarrollo web'],
    label: 'Diseño & Desarrollo web',
    description: 'Sitio web para restaurante con carta digital, reservas y contacto.',
    thumb: '/imagenes/tadi_web/01-inicio.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/tadi_web/01-inicio.png',
        label: 'Inicio — hero, platillos destacados y CTA de reserva',
      },
      {
        src: '/imagenes/tadi_web/02-menu.png',
        label: 'Menú — navegación por categorías y productos',
      },
      {
        src: '/imagenes/tadi_web/03-menu-detalle.png',
        label: 'Detalle de plato — descripción, precio y opciones',
      },
      {
        src: '/imagenes/tadi_web/04-contacto.png',
        label: 'Contacto — formulario, ubicación y horarios',
      },
    ],
  },
  {
    title: 'TADI — Manual de Marca',
    categories: ['Branding'],
    label: 'Branding',
    description:
      'Manual de identidad visual: sistema gráfico, tipografía y aplicaciones.',
    thumb: '/imagenes/tadi_manual_de_marca/01-inicio.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/tadi_manual_de_marca/01-inicio.png',
        label: 'Portada — presentación del manual',
      },
      {
        src: '/imagenes/tadi_manual_de_marca/02-frame2.png',
        label: 'Logo — construcción, variantes y zona de seguridad',
      },
      {
        src: '/imagenes/tadi_manual_de_marca/03-frame3.png',
        label: 'Paleta cromática — colores primarios y secundarios',
      },
      {
        src: '/imagenes/tadi_manual_de_marca/04-frame4.png',
        label: 'Tipografía y aplicaciones de marca',
      },
    ],
  },
  {
    title: 'TADI — Carta',
    categories: ['Diseño gráfico'],
    label: 'Diseño gráfico',
    description: 'Diseño de carta y papelería institucional para restaurante.',
    thumb: '/imagenes/tadi_carta/01-carta.png',
    thumbPosition: 'top center',
    gallery: [
      {
        src: '/imagenes/tadi_carta/01-carta.png',
        label: 'Carta — diseño principal con menú y categorías',
      },
      {
        src: '/imagenes/tadi_carta/02-carta-pagina2.png',
        label: 'Carta página 2 — platillos, bebidas y postres',
      },
    ],
  },
  {
    title: 'Visor 360° — Lotes',
    categories: ['Desarrollo web', 'UI/UX'],
    label: 'Desarrollo web',
    description:
      'Visor interactivo 360° para mostrar lotes y entornos inmobiliarios.',
    thumb: '/imagenes/visor_360_lotes/01-inicio.png',
    thumbPosition: 'center center',
    gallery: [
      {
        src: '/imagenes/visor_360_lotes/01-inicio.png',
        label: 'Inicio del visor — vista 360° del lote',
      },
      {
        src: '/imagenes/visor_360_lotes/02-entorno.png',
        label: 'Entorno — vista panorámica del contexto',
      },
      {
        src: '/imagenes/visor_360_lotes/03-detalle.png',
        label: 'Detalle — acercamientos y puntos de interés',
      },
    ],
  },
  {
    title: 'Invitación de Boda',
    categories: ['Diseño gráfico', 'App móvil'],
    label: 'Diseño gráfico',
    description:
      'Diseño de invitación personalizada con identidad tipográfica y ornamental.',
    thumb: '/imagenes/invitaciones/invitacion_boda.png',
    thumbPosition: 'center center',
    gallery: [
      {
        src: '/imagenes/invitaciones/invitacion_boda.png',
        label: 'Invitación — pieza gráfica principal',
      },
    ],
  },
];

export const featuredProjects = projects.slice(0, 3);
