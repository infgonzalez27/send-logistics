export const HERO_SLIDES = [
  {
    id: 'vuelos-directos',
    eyebrow: 'Vuelos directos · Miami → Venezuela',
    titleLight: 'Vuelos directos.',
    titleBold: 'Sin escalas, sin retrasos.',
    subtitle:
      'Despachos aéreos semanales desde nuestro almacén en Doral hacia Caracas y toda Venezuela con seguimiento real.',
    primaryLabel: 'Cotizar envío aéreo',
    primaryHref: '#herramientas',
    secondaryLabel: 'Rastrear paquete',
    secondaryAction: 'track',
    img: '/assets/hero-flights.jpg',
    alt: 'Avión de carga de Send Logistics para vuelos directos Miami a Venezuela',
    mode: 'air',
  },
  {
    id: 'velocidad-luz',
    eyebrow: 'Carga aérea de élite',
    titleLight: 'Tu carga a la',
    titleBold: 'velocidad de la luz.',
    subtitle:
      'Recibe tus compras de EE.UU. y carga urgente en 3 a 5 días hábiles. Reempaque inteligente para pagar menos volumen.',
    primaryLabel: 'Abrir casillero gratis',
    primaryAction: 'casillero',
    secondaryLabel: 'Calcular tarifa',
    secondaryHref: '#herramientas',
    img: '/assets/hero-turbo-box.jpg',
    alt: 'Paquete con turbinas en grafito y amarillo lima representando velocidad aérea de Send Logistics',
    mode: 'air',
  },
  {
    id: 'maritimo',
    eyebrow: 'Envíos marítimos · FCL y LCL',
    titleLight: 'Temporada alta,',
    titleBold: 'paquetes sin estrés.',
    subtitle:
      'Salidas marítimas semanales desde el Puerto de Miami para cajas grandes, hogar y carga comercial sin complicaciones.',
    primaryLabel: 'Calcular marítimo',
    primaryHref: '#herramientas',
    secondaryLabel: 'Hablar por WhatsApp',
    secondaryHref: 'https://wa.me/584242642381',
    img: '/assets/hero-maritime.jpg',
    alt: 'Buque portacontenedores minimalista de Send Logistics en grafito y amarillo lima',
    mode: 'sea',
  },
];

export const PACKAGE_PRESETS = [
  { id: 'amazon', label: 'Paquete Amazon', weight: 5, l: 12, w: 10, h: 6, mode: 'air' },
  { id: 'mediana', label: 'Caja mediana', weight: 15, l: 18, w: 14, h: 12, mode: 'air' },
  { id: 'hogar', label: 'Electrodoméstico', weight: 38, l: 24, w: 20, h: 18, mode: 'sea' },
  { id: 'comercial', label: 'Carga comercial', weight: 120, l: 36, w: 24, h: 24, mode: 'sea' },
];

export const ORIGINS = [
  { value: 'miami', label: 'Miami, FL (Doral)', mult: 1 },
  { value: 'orlando', label: 'Orlando, FL', mult: 1.08 },
  { value: 'panama', label: 'Panamá', mult: 1.15 },
  { value: 'china', label: 'China (Guangdong)', mult: 1.45 },
];

export const DESTINATIONS = [
  { value: 'caracas', label: 'Caracas, Venezuela', surcharge: 0 },
  { value: 'valencia', label: 'Valencia / Maracay', surcharge: 6 },
  { value: 'maracaibo', label: 'Maracaibo / Occidente', surcharge: 10 },
  { value: 'interior', label: 'Otras ciudades (Interior)', surcharge: 12 },
];

export const TRACKING_RECORDS = {
  'SL-MIA-84920': {
    route: 'Miami, FL (Doral) → Caracas, VE · Aéreo',
    status: 'En tránsito aéreo',
    weight: '12.4 lb · 2 paquetes consolidados',
    progress: 72,
    steps: [
      { title: 'Recibido en Doral', meta: '19 Dic · 10:14 AM', state: 'done' },
      { title: 'Consolidado', meta: '20 Dic · 02:40 PM', state: 'done' },
      { title: 'Vuelo directo a CCS', meta: 'En curso · Salida semanal', state: 'current' },
      { title: 'Entrega en Caracas', meta: 'Estimado 24 Dic', state: 'pending' },
    ],
  },
  'SL-MAR-30214': {
    route: 'Miami, FL (Doral) → Valencia, VE · Marítimo',
    status: 'En aduana destino',
    weight: '4.8 ft³ · Caja consolidada',
    progress: 68,
    steps: [
      { title: 'Recibido en Doral', meta: '08 Dic · 09:30 AM', state: 'done' },
      { title: 'Zarpó buque', meta: '11 Dic · Puerto de Miami', state: 'done' },
      { title: 'Aduana destino', meta: 'En proceso · Puerto Cabello', state: 'current' },
      { title: 'Despacho final', meta: 'Próximo paso', state: 'pending' },
    ],
  },
};

export const SERVICES = [
  {
    id: 'aereo',
    label: 'Aéreo',
    tag: '3 – 5 DÍAS HÁBILES',
    title: 'Servicio Aéreo Directo',
    desc: 'Vuelos directos sin escalas para compras online, tecnología, repuestos y mercancía urgente desde Miami hacia toda Venezuela.',
    bullets: [
      'Salidas aéreas semanales garantizadas desde Doral',
      'Cálculo claro por peso real o volumétrico',
      'Despacho aduanal ágil y entrega segura',
    ],
    img: '/assets/air-cargo.jpg',
    alt: 'Servicio aéreo de Send Logistics',
  },
  {
    id: 'maritimo',
    label: 'Marítimo',
    tag: '12 – 18 DÍAS · FCL / LCL',
    title: 'Servicio Marítimo',
    desc: 'Contenedores completos o carga parcial por pie cúbico con la mejor rentabilidad para cajas grandes, hogar e importaciones comerciales.',
    bullets: [
      'Tarifa transparente por pie cúbico (ft³)',
      'Salidas semanales desde el Puerto de Miami',
      'Manejo profesional de carga personal y B2B',
    ],
    img: '/assets/sea-cargo.jpg',
    alt: 'Servicio marítimo de Send Logistics',
  },
  {
    id: 'courier',
    label: 'Courier',
    tag: 'PUERTA A PUERTA',
    title: 'Courier Internacional',
    desc: 'Entrega rápida y protegida para documentos importantes y paquetes pequeños con notificaciones en cada paso.',
    bullets: [
      'Recepción y alerta el mismo día en Miami',
      'Entrega directa en Caracas e interior del país',
      'Soporte humano directo por WhatsApp',
    ],
    img: '/assets/courier-delivery.jpg',
    alt: 'Servicio courier puerta a puerta de Send Logistics',
  },
  {
    id: 'consolidada',
    label: 'Consolidada',
    tag: 'REEMPAQUE INTELIGENTE',
    title: 'Carga Consolidada',
    desc: 'Agrupamos tus compras de diferentes tiendas o proveedores en un solo envío optimizado para eliminar espacio vacío y ahorrar flete.',
    bullets: [
      'Reempaque profesional en nuestro almacén de Miami',
      'Verificación de mercancía antes de embarcar',
      'Conexiones activas desde Miami, Panamá y China',
    ],
    img: '/assets/warehouse.jpg',
    alt: 'Almacén y carga consolidada de Send Logistics',
  },
];

export const OFFICES = [
  {
    id: 'miami',
    name: 'Miami, FL',
    role: 'Hub Principal',
    img: '/assets/miami.jpg',
    tag: 'SEDE PRINCIPAL · EE.UU.',
    title: 'Send Logistics Miami (Doral)',
    address: '',
    phone: '(786) 569-9031 / (305) 629-5016',
    cta: 'https://wa.me/17865699031',
    ctaLabel: 'WhatsApp Miami',
  },
  {
    id: 'orlando',
    name: 'Orlando, FL',
    role: 'Recepción USA',
    img: '/assets/orlando.jpg',
    tag: 'RECEPCIÓN FLORIDA · EE.UU.',
    title: 'Send Logistics Orlando',
    address: '',
    phone: '(407) 360-2556',
    cta: 'tel:+14073602556',
    ctaLabel: 'Llamar a Orlando',
  },
  {
    id: 'caracas',
    name: 'Caracas',
    role: 'Distribución VE',
    img: '/assets/caracas.jpg',
    tag: 'DISTRIBUCIÓN · VENEZUELA',
    title: 'Send Logistics Caracas',
    address: '',
    phone: '+58 424-2642381',
    cta: 'https://wa.me/584242642381',
    ctaLabel: 'WhatsApp Caracas',
  },
  {
    id: 'panama',
    name: 'Panamá',
    role: 'Carga Regional',
    img: '/assets/panama.jpg',
    tag: 'CONEXIÓN REGIONAL · PANAMÁ',
    title: 'Operaciones Panamá',
    address: '',
    phone: 'info@send-logistics.com',
    cta: 'https://wa.me/584242642381?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20env%C3%ADos%20desde%20Panam%C3%A1.',
    ctaLabel: 'Consultar Panamá',
  },
  {
    id: 'china',
    name: 'China',
    role: 'Importación B2B',
    img: '/assets/china.jpg',
    tag: 'IMPORTACIÓN DIRECTA · ASIA',
    title: 'Operaciones China (Guangdong)',
    address: '',
    phone: 'info@send-logistics.com',
    cta: 'https://wa.me/584242642381?text=Hola%2C%20quisiera%20informaci%C3%B3n%20sobre%20importaciones%20desde%20China.',
    ctaLabel: 'Consultar China',
  },
  {
    id: 'espana',
    name: 'España',
    role: 'Pronto',
    soon: true,
    img: '/assets/madrid.jpg',
    tag: 'PRÓXIMA APERTURA · EUROPA',
    title: 'Send Logistics España (Pronto)',
    address: '',
    phone: 'info@send-logistics.com',
    cta: 'https://wa.me/584242642381?text=Hola%2C%20quiero%20enterarme%20cuando%20abran%20la%20ruta%20Espa%C3%B1a.',
    ctaLabel: 'Avísame al abrir',
  },
];

export const ABOUT_INFO = {
  group: 'Benari Group',
  slogan: 'Su carga a tiempo y sin contratiempo',
  headlineLight: 'Conectando mundos,',
  headlineBold: 'superando distancias.',
  intro:
    'En Send Logistics nos especializamos en el envío internacional de encomiendas aéreas, marítimas, courier, carga consolidada y fletamentos. Transformamos los desafíos logísticos en experiencias fluidas, seguras y accesibles.',
  mission:
    'Superar las expectativas de cada cliente garantizando un servicio internacional que combina seguridad, confiabilidad y responsabilidad. Con un equipo dedicado, aseguramos que cada paquete —por mar o aire— llegue en perfectas condiciones con soluciones económicas sin comprometer la calidad.',
  vision:
    'Consolidarnos como líderes indiscutibles en el mercado de encomiendas y ser la primera elección por nuestra calidad de servicio y atención excepcional, evolucionando constantemente para ofrecer rapidez, seguridad y precios accesibles.',
  values: [
    {
      icon: 'fa-solid fa-arrow-trend-up',
      title: 'Crecimiento colectivo',
      desc: 'Fomentamos nuevas ideas y desarrollo continuo con visión innovadora.',
    },
    {
      icon: 'fa-solid fa-people-group',
      title: 'Unión de equipo',
      desc: 'Solidaridad y trabajo cohesivo entre áreas para máxima eficiencia.',
    },
    {
      icon: 'fa-solid fa-handshake',
      title: 'Respeto mutuo',
      desc: 'Valoramos a cada persona, reflejándolo en el trato a cada cliente.',
    },
    {
      icon: 'fa-solid fa-scale-balanced',
      title: 'Honestidad',
      desc: 'Integridad y transparencia en cada decisión y operación logística.',
    },
    {
      icon: 'fa-solid fa-compass',
      title: 'Liderazgo',
      desc: 'Decisiones informadas y estratégicas que impulsan nuevos caminos.',
    },
  ],
};

export const OFFICIAL_URLS = {
  loginAdmin: 'https://s3.stephytrackingonline.com/SendLogistics/header/login.asp',
  consignee: 'https://s3.stephytrackingonline.com/SendLogistics/Consignees',
  agent: 'https://s3.stephytrackingonline.com/SendLogistics/Agents',
  registerConsignee: 'https://s3.stephytrackingonline.com/SendLogistics/header/NewConsigneeAccount.asp?tipo=c',
  tracking: 'https://s3.stephytrackingonline.com/SendLogistics/MainWebSite.asp',
};

export const ACCOUNT_PORTALS = [
  {
    id: 'consignee',
    icon: 'fa-solid fa-box-open',
    badge: 'Clientes',
    title: 'Consignatario',
    desc: 'Ingresa a tu casillero para revisar paquetes recibidos en Doral, crear pre-alertas, ver facturas y hacer seguimiento.',
    cta: 'Ingresar como Consignatario',
    url: OFFICIAL_URLS.consignee,
  },
  {
    id: 'register',
    icon: 'fa-solid fa-user-plus',
    badge: 'Nuevo cliente · Gratis',
    title: 'Registro de Consignatario',
    desc: 'Crea tu cuenta oficial sin costo mensual y obtén al instante tu código de casillero en Miami y Orlando.',
    cta: 'Registrarme ahora',
    url: OFFICIAL_URLS.registerConsignee,
    featured: true,
  },
  {
    id: 'agent',
    icon: 'fa-solid fa-briefcase',
    badge: 'Aliados',
    title: 'Agente',
    desc: 'Portal exclusivo para agentes comerciales, gestión de cargas consolidadas y seguimiento de cuentas.',
    cta: 'Acceso Agentes',
    url: OFFICIAL_URLS.agent,
  },
  {
    id: 'admin',
    icon: 'fa-solid fa-user-shield',
    badge: 'Interno',
    title: 'Administradores',
    desc: 'Acceso al panel administrativo oficial de Send Logistics para operaciones, almacén y despacho.',
    cta: 'Acceso Administradores',
    url: OFFICIAL_URLS.loginAdmin,
  },
];

export const FAQS = [
  {
    q: '¿Cómo se calcula un envío aéreo vs. marítimo?',
    a: 'En aéreo se toma el mayor entre peso real (lb) y peso volumétrico (L × A × H / 166). En marítimo se calcula por pie cúbico (L × A × H / 1728), ideal para cajas pesadas o grandes.',
  },
  {
    q: '¿Puedo consolidar compras de varias tiendas?',
    a: 'Sí. Recibimos tus paquetes en Doral, los reempacamos de forma segura para eliminar espacio vacío y enviamos todo junto para que ahorres en flete.',
  },
  {
    q: '¿Hacen entregas al interior de Venezuela?',
    a: 'Sí. Operamos desde nuestra sede en Caracas y despachamos puerta a puerta hacia Valencia, Maracay, Maracaibo, Barquisimeto, Oriente y todo el país.',
  },
  {
    q: '¿El casillero en Miami tiene costo mensual?',
    a: 'No, abrir y mantener tu casillero en Send Logistics es 100% gratuito. Solo pagas por los envíos que despaches.',
  },
];
