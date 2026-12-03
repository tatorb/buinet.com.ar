// Servicios / unidades — textos tomados del sitio actual (buinet.com.ar).
// Reutilizados en la Home y como base de cada página de servicio.

export interface Servicio {
  slug: string;
  titulo: string;
  href: string;
  resumen: string;
  icono: string; // clave de ícono (ver Icon.astro)
  hero: string;  // foto de fondo del hero (servida desde /wp-content/uploads del server)
  // Foto del equipo para la card de la home, sobre fondo transparente y
  // recortada a 320×200 (8:5). Reemplaza al ícono en ese lugar nada más: el
  // resto del sitio sigue usando `icono`. Los nombres de archivo no siguen al
  // slug, así que cada uno va escrito acá y no se arma por convención.
  imagen?: string;
  // Miniatura cuadrada de 144×144 para el desplegable "Servicios y Productos".
  // Va aparte de `imagen` porque es otro recorte: cuadrado y más chico, no el
  // 8:5 de la card. Mismo criterio con los nombres, van escritos uno por uno.
  miniatura?: string;
  // Cuánto achicar el dibujo dentro de su caja en la card de la home, cuando
  // la foto ocupa más lienzo que las demás y por eso se percibe más grande.
  // Video inteligente llena el 86% de su lienzo y Audio IP el 90%, contra el
  // 30% a 47% del resto. La caja no cambia, así que los títulos de las seis
  // cards siguen alineados: lo que se achica es el dibujo. Sin valor, 1.
  escalaImagen?: number;
}

export const servicios: Servicio[] = [
  {
    slug: 'video-inteligente',
    escalaImagen: 0.8,
    miniatura: '/img/menu/menu-video-inteligente.webp',
    imagen: '/img/servicios/servicio-video-inteligente.webp',
    titulo: 'Video inteligente',
    href: '/video-inteligente/',
    icono: 'camera',
    hero: '/img/video-inteligente-hero.jpg',
    resumen:
      'Detección en tiempo real, control operativo y seguridad para operaciones corporativas e industriales.',
  },
  {
    slug: 'videovigilancia',
    miniatura: '/img/menu/menu-videovigilancia.webp',
    titulo: 'Videovigilancia',
    href: '/videovigilancia/',
    icono: 'camera',
    hero: '/wp-content/uploads/2025/01/Fondo-AXIS-100.jpg',
    resumen:
      'Integramos soluciones avanzadas de videovigilancia para proteger tus activos, permitiéndote supervisar remotamente, grabar y almacenar datos de manera eficiente y accesible en tiempo real.',
  },
  {
    slug: 'control-de-accesos',
    miniatura: '/img/menu/menu-control-accesos.webp',
    imagen: '/img/servicios/servicio-control-accesos.webp',
    titulo: 'Control de Accesos',
    href: '/control-de-accesos/',
    icono: 'lock',
    hero: '/wp-content/uploads/2025/01/Control-de-Accesos.webp',
    resumen:
      'Diseñamos sistemas inteligentes de control de acceso, asegurando la gestión eficiente de autorizaciones y resguardando tus instalaciones con tecnología moderna y confiable.',
  },
  {
    slug: 'data-center',
    miniatura: '/img/menu/menu-datacenter.webp',
    imagen: '/img/servicios/servicio-datacenter.webp',
    titulo: 'Datacenter Capitalinas',
    href: '/data-center/',
    icono: 'server',
    hero: '/wp-content/uploads/2024/07/Datacenter-Hero.jpg',
    resumen:
      'Optimizamos la infraestructura tecnológica de tu empresa con sistemas eficientes y procesos robustos, diseñados para garantizar fluidez, seguridad y alto rendimiento en cada operación.',
  },
  {
    slug: 'infraestructura-de-red',
    miniatura: '/img/menu/menu-infraestructura-red.webp',
    imagen: '/img/servicios/servicio-infraestructura-red.webp',
    titulo: 'Infraestructura de Red',
    href: '/infraestructura-de-red/',
    icono: 'network',
    hero: '/wp-content/uploads/2024/07/A4.jpg',
    resumen:
      'Establecemos redes convergentes de alta capacidad, facilitando la comunicación LAN o inalámbrica fluida entre dispositivos y garantizando un desempeño confiable y continuo.',
  },
  {
    // Va pegado a Infraestructura de Red: son la misma capa, el cableado
    // físico y los activos que corren encima.
    slug: 'cableado-estructurado',
    miniatura: '/img/menu/menu-cableado-estructurado.webp',
    imagen: '/img/servicios/servicio-cableado-estructurado.webp',
    titulo: 'Cableado Estructurado',
    href: '/cableado-estructurado/',
    icono: 'network',
    hero: '/wp-content/uploads/2026/07/bloom-c61f2c98-db75-4bbc-aa2d-0e1d781b2d6f.jpg',
    resumen:
      'Instalamos cableado estructurado UTP Cat6, Cat6A y Cat8 y fibra óptica. Somos instaladores certificados CommScope y certificamos cada línea con equipos Fluke.',
  },
  {
    slug: 'audio-ip',
    escalaImagen: 0.8,
    miniatura: '/img/menu/menu-audio-ip.webp',
    imagen: '/img/servicios/servicio-audio-ip.webp',
    titulo: 'Audio IP',
    href: '/audio-ip/',
    icono: 'speaker',
    hero: '/wp-content/uploads/2024/08/AXIS-PArlantes-cielo-razo.jpeg',
    resumen:
      'Implementamos sistemas de audio IP innovadores, perfectos para comunicación corporativa, seguridad y entretenimiento, conectados directamente a tus redes convergentes.',
  },
];

// Industrias / segmentos que atiende la empresa.
export const industrias = [
  {
    titulo: 'Sector Industrial y Productivo',
    icono: 'factory',
    resumen:
      'Proveemos soluciones integrales para la automatización, conectividad y seguridad en entornos industriales, optimizando procesos productivos y asegurando la continuidad operativa con tecnología avanzada.',
  },
  {
    titulo: 'Complejos Residenciales y Barrios Privados',
    icono: 'building',
    resumen:
      'Diseñamos infraestructuras tecnológicas para complejos residenciales que garantizan seguridad, conectividad y comodidad, mejorando la calidad de vida y experiencia de sus residentes.',
  },
  {
    titulo: 'Comercios y Redes de Franquicias',
    icono: 'store',
    resumen:
      'Ofrecemos soluciones tecnológicas personalizadas para comercios, fortaleciendo su conectividad, sistemas de seguridad y gestión, optimizando la experiencia del cliente y las operaciones.',
  },
];

// Partners estratégicos (logos servidos desde /wp-content/uploads del server).
export const partners = [
  {
    nombre: 'Axis Communications',
    detalle: 'Solution Gold Partner',
    logo: '/wp-content/uploads/2025/03/logo_axis_cpp_solution_gold_cmyk-1-300x195.jpg',
    resumen:
      'Socio líder en soluciones de seguridad integradas: sistemas avanzados de videovigilancia y control para garantizar protección, conectividad y eficiencia en proyectos empresariales de alto estándar.',
  },
  {
    nombre: 'CISCO',
    detalle: 'Partner',
    logo: '/wp-content/uploads/2024/07/Cisco.png',
    resumen:
      'Innovamos con Cisco para ofrecer soluciones de conectividad y redes avanzadas, diseñadas para maximizar la productividad y robustez en infraestructuras empresariales de cualquier escala.',
  },
  {
    nombre: 'Cambium Networks',
    detalle: 'Connected Partner',
    logo: '/wp-content/uploads/2024/07/Cambium.png',
    resumen:
      'Integramos tecnología de Cambium Networks para crear redes inalámbricas eficientes, escalables y confiables, ideales para empresas que buscan máxima conectividad y desempeño en sus operaciones.',
  },
];
