import {
  ConceptItem,
  TimelinePhase,
  FundingChannel,
  ValueLadderStep,
  SeasonItem,
  WayToParticipate,
  TransparencyItem,
} from '../types';

export const PROJECT_INFO = {
  name: 'Casa de Discípulos',
  organization: 'La Alianza',
  sede: 'Sede Lomas',
  location: 'Popayán, Cauca, Colombia',
  mainQuote: 'Una casa para formar discípulos que hagan discípulos.',
  subQuote: 'Una visión que nace en Lomas, Popayán, y que soñamos pueda servir a generaciones.',
  coreIdea: 'La Casa no es el propósito. Es una herramienta para cumplir la misión.',
  mission: 'FORMAR DISCÍPULOS QUE HAGAN DISCÍPULOS.',
  targetAmountRange: '$500 – $600 MILLONES COP',
  timelineSpan: '24 Meses (2026 - 2028)',
  landSize: '200 m² aproximadamente',
  
  // Media references provided by user
  media: {
    sitePhotoDriveUrl: 'https://drive.google.com/file/d/17dgTnqi8d5jThtP90bj477PRBMKdgZzC/view?usp=sharing',
    sitePhotoDriveId: '17dgTnqi8d5jThtP90bj477PRBMKdgZzC',
    sitePhotoDirectUrl: 'https://lh3.googleusercontent.com/d/17dgTnqi8d5jThtP90bj477PRBMKdgZzC',
    renderDriveUrl1: 'https://drive.google.com/file/d/1F7qzJLSQwYt8Fm7wQjxFp4268bt0Nokq/view?usp=sharing',
    renderDriveId1: '1F7qzJLSQwYt8Fm7wQjxFp4268bt0Nokq',
    renderDriveUrl2: 'https://drive.google.com/file/d/19u6yjbrdD2-y-oWhOy7pWYgCglI8EgvU/view?usp=drive_link',
    renderDriveId2: '19u6yjbrdD2-y-oWhOy7pWYgCglI8EgvU',
    videoDriveUrl: 'https://drive.google.com/file/d/1je5jDcK-QrCYkKxaQRqCscpouLal6y6I/view?usp=drive_link',
    videoDriveId: '1je5jDcK-QrCYkKxaQRqCscpouLal6y6I',
  },

  // Contact placeholders
  contact: {
    whatsappNumber: '+573000000000', // Editable placeholder
    whatsappDisplay: '+57 (300) 000-0000',
    email: 'contacto@alianzalomas.org',
    instagram: 'https://instagram.com/alianzalomas',
    facebook: 'https://facebook.com/alianzalomas',
    youtube: 'https://youtube.com',
  },
};

export const FOUR_CONCEPTS: ConceptItem[] = [
  {
    id: 'formar',
    title: 'FORMAR',
    subtitle: 'Fundamentos firmes',
    description: 'Establecer raíces espirituales sólidas, carácter en Cristo y entendimiento bíblico para cada etapa de la vida.',
    iconName: 'BookOpen',
  },
  {
    id: 'discipular',
    title: 'DISCIPULAR',
    subtitle: 'Acompañamiento cercano',
    description: 'Caminar persona a persona, modelando la vida de Jesús en relaciones intencionales de amor, verdad y madurez.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'capacitar',
    title: 'CAPACITAR',
    subtitle: 'Herramientas prácticas',
    description: 'Desarrollar dones ministeriales, habilidades de liderazgo servidor y preparación para impactar la sociedad.',
    iconName: 'Sparkles',
  },
  {
    id: 'enviar',
    title: 'ENVIAR',
    subtitle: 'Transformación y alcance',
    description: 'Comisionar discípulos maduros a influir en sus familias, profesiones, comunidades y plantar nuevas obras.',
    iconName: 'Compass',
  },
];

export const TIMELINE_PHASES: TimelinePhase[] = [
  {
    year: '2026',
    theme: 'VISIÓN Y FUNDAMENTOS',
    description: 'Consolidación de las bases espirituales, técnicas y relacionales del proyecto.',
    isCurrent: true,
    milestones: [
      'Fortalecer el discipulado intencional en la congregación',
      'Definir y pulir el diseño conceptual y arquitectónico',
      'Estructurar el presupuesto técnico y financiero',
      'Comenzar la red de aliados y amigos de la visión',
      'Activar los primeros constructores de visión',
    ],
  },
  {
    year: '2027',
    theme: 'FORMAR Y MULTIPLICAR',
    description: 'Expansión de la capacidad formativa y crecimiento en la comunidad de apoyo.',
    milestones: [
      'Levantar nuevos discipuladores y mentores',
      'Desarrollar Casa de Discípulos como plataforma de formación',
      'Ampliar alianzas estratégicas con iglesias y líderes',
      'Desarrollar campañas de participación comunitaria',
      'Avanzar significativamente en el capital acumulado',
    ],
  },
  {
    year: '2028',
    theme: 'CONSTRUIR Y PREPARAR',
    description: 'Materialización de la primera etapa física cuando las condiciones estén dadas.',
    milestones: [
      'Completar el fondo de capital proyectado',
      'Consolidar diseño arquitectónico definitivo y licencias',
      'Gestión formal de permisos y estudios de ingeniería',
      'Planificación operativa de obra y veeduría',
      'Comenzar la primera etapa cuando las condiciones sean adecuadas',
    ],
  },
];

export const FUNDING_CHANNELS: FundingChannel[] = [
  {
    id: 'comunidad',
    title: 'Comunidad Lomas',
    subtitle: 'El corazón de nuestra congregación',
    description: 'Participación voluntaria y generosa de las familias y miembros de nuestra comunidad local.',
    iconName: 'Users',
  },
  {
    id: 'constructores',
    title: 'Constructores de Visión',
    subtitle: 'Sembradores estratégicos',
    description: 'Personas que sienten en su corazón realizar aportes significativos para acelerar las etapas del proyecto.',
    iconName: 'ShieldCheck',
    highlight: 'Aporte de Impulso',
  },
  {
    id: 'iglesias',
    title: 'Iglesias y Aliados',
    subtitle: 'El cuerpo de Cristo en unidad',
    description: 'Pastores, comunidades cristianas y ministerios afines que desean sumarse fraternalmente a esta visión.',
    iconName: 'Building2',
  },
  {
    id: 'plataforma',
    title: 'Casa de Discípulos',
    subtitle: 'Sostenibilidad a través del servicio',
    description: 'Recursos provenientes de iniciativas formativas, talleres, cursos, eventos y materiales de discipulado.',
    iconName: 'GraduationCap',
  },
  {
    id: 'empresas',
    title: 'Empresas y Aliados Estratégicos',
    subtitle: 'Profesionales y alianzas de impacto',
    description: 'Convenios, servicios profesionales, patrocinios y aportes en especie o técnicos para la infraestructura.',
    iconName: 'Briefcase',
  },
];

export const VALUE_LADDER: ValueLadderStep[] = [
  {
    step: 1,
    title: 'Contenido Gratuito',
    scope: 'Acceso Universal',
    description: 'Guías breves, reflexiones, podcast y fundamentos abiertos para sembrar la cultura de discipulado.',
    badge: 'Semilla',
  },
  {
    step: 2,
    title: 'Recursos de Entrada',
    scope: 'Iniciación',
    description: 'Manuales de estudio, cuadernos devocionales y dinámicas para grupos pequeños y familias.',
    badge: 'Inicio',
  },
  {
    step: 3,
    title: 'The Jesus Model',
    scope: 'Inmersión',
    description: 'Metodología integral basada en cómo Jesús formó a los Doce: relaciones, práctica y multiplicación.',
    badge: 'Modelo Central',
  },
  {
    step: 4,
    title: 'Programas Avanzados',
    scope: 'Formación de Formadores',
    description: 'Capacitación intensiva para mentores, pastores y líderes de discipulado generacional.',
    badge: 'Liderazgo',
  },
  {
    step: 5,
    title: 'Comunidad & Mentoría',
    scope: 'Acompañamiento Continuo',
    description: 'Red activa de apoyo, mesas redondas, seguimiento pastoral y supervisión relacional.',
    badge: 'Comunidad',
  },
  {
    step: 6,
    title: 'Implementación en Iglesias',
    scope: 'Impacto Regional y Global',
    description: 'Asesoría y transferencia del modelo para que otras congregaciones levanten sus propias Casas de Discípulos.',
    badge: 'Multiplicación',
  },
];

export const FOUR_SEASONS: SeasonItem[] = [
  {
    id: 'formar',
    emoji: '🌱',
    name: 'FORMAR',
    question: '¿Estamos creciendo?',
    focus: 'Raíces y Carácter',
    purpose: 'Priorizar el estudio de la Palabra, la madurez espiritual y la salud interior de cada creyente.',
    color: 'from-amber-50 to-orange-50 border-amber-200 text-amber-900',
  },
  {
    id: 'multiplicar',
    emoji: '🔥',
    name: 'MULTIPLICAR',
    question: '¿Estamos formando a otros?',
    focus: 'Discipulado Activo',
    purpose: 'Asegurar que cada discípulo esté invirtiendo intencionalmente en la vida de otra persona.',
    color: 'from-rose-50 to-red-50 border-red-200 text-red-900',
  },
  {
    id: 'construir',
    emoji: '🧱',
    name: 'CONSTRUIR',
    question: '¿Cómo participamos?',
    focus: 'Generosidad y Acción',
    purpose: 'Espacios específicos para planear, sumar recursos y avanzar en la infraestructura sin agotamiento.',
    color: 'from-stone-100 to-stone-50 border-stone-300 text-stone-900',
  },
  {
    id: 'enviar',
    emoji: '🌎',
    name: 'ENVIAR',
    question: '¿A quién estamos alcanzando?',
    focus: 'Misión en la Ciudad',
    purpose: 'Servir a los necesitados, bendecir a Popayán e impactar las esferas de la sociedad.',
    color: 'from-emerald-50 to-teal-50 border-emerald-200 text-emerald-900',
  },
];

export const WAYS_TO_PARTICIPATE: WayToParticipate[] = [
  {
    id: 'orar',
    action: 'ORAR',
    tagline: 'El cimiento de toda la obra',
    description: 'Interceder por la pureza de la visión, la salud de las familias, la sabiduría del liderazgo y la provisión divina.',
    icon: 'Flame',
    recommendedFor: 'Toda persona que crea en el poder de la oración',
  },
  {
    id: 'servir',
    action: 'SERVIR',
    tagline: 'Manos dispuestas y corazón humilde',
    description: 'Sumar tu tiempo, energía y habilidades en las actividades comunitarias, logística y apoyo de eventos.',
    icon: 'Hands',
    recommendedFor: 'Voluntarios con pasión por servir a otros',
  },
  {
    id: 'discipular',
    action: 'DISCIPULAR',
    tagline: 'El propósito central de la casa',
    description: 'Abrir tu vida para acompañar a una persona en su caminar con Cristo y ayudarle a crecer en fe y carácter.',
    icon: 'Heart',
    recommendedFor: 'Creyentes con deseo de invertir en personas',
  },
  {
    id: 'aportar',
    action: 'APORTAR',
    tagline: 'Generosidad libre y con propósito',
    description: 'Dar recursos financieros de manera voluntaria, sistemática o extraordinaria para la meta del fondo.',
    icon: 'Coins',
    recommendedFor: 'Quienes deseen sembrar financieramente',
  },
  {
    id: 'conectar',
    action: 'CONECTAR',
    tagline: 'Tender puentes estratégicos',
    description: 'Vincular a profesionales, arquitectos, empresarios, pastores o ministerios que puedan bendecir la visión.',
    icon: 'Share2',
    recommendedFor: 'Personas con redes relacionales y contactos',
  },
  {
    id: 'compartir',
    action: 'COMPARTIR LA VISIÓN',
    tagline: 'Voz e inspiración',
    description: 'Comunicar esta página, contar la historia a amigos y familiares y mantener encendida la expectativa.',
    icon: 'Megaphone',
    recommendedFor: 'Embajadores de la visión en todo lugar',
  },
];

export const TRANSPARENCY_REPORTS: TransparencyItem[] = [
  {
    title: 'Informe Preliminar de Visión y Concepto',
    date: 'Fase Inicial 2026',
    status: 'Publicado',
    description: 'Presentación del terreno (~200 m²), concepto de 2 niveles y lineamientos iniciales de diseño.',
    tag: 'Fundamento',
  },
  {
    title: 'Estructuración de Presupuesto y Cotizaciones',
    date: 'En Proceso 2026',
    status: 'En preparación',
    description: 'Estudios preliminares de suelo, cálculos estructurales y desglose de costos por capítulos.',
    tag: 'Técnico',
  },
  {
    title: 'Rendición de Fondos Semestral',
    date: 'Próxima Publicación',
    status: 'Programado',
    description: 'Reporte abierto con balance de ingresos, destino de cada aporte y estado del fondo pro-construcción.',
    tag: 'Financiero',
  },
  {
    title: 'Radicación de Licencias y Permisos',
    date: 'Programado 2027-2028',
    status: 'Programado',
    description: 'Actualizaciones sobre trámites oficiales ante curaduría y autoridades competentes en Popayán.',
    tag: 'Legal',
  },
];

export const CORE_FAQ_SUMMARY = [
  {
    q: '1. ¿Qué es Casa de Discípulos?',
    a: 'Es una visión de La Alianza Sede Lomas para crear un espacio dedicado a formar personas, levantar discipuladores, capacitar líderes y enviar discípulos a transformar familias, comunidades y generaciones.',
  },
  {
    q: '2. ¿Por qué queremos construirla?',
    a: 'Porque creemos que una iglesia saludable no sólo reúne personas un domingo, sino que forma discípulos. Soñamos con un lugar diseñado específicamente alrededor de esta misión formativa.',
  },
  {
    q: '3. ¿Qué relación tiene con La Alianza Sede Lomas?',
    a: 'Es la iniciativa y proyecto ministerial de nuestra sede en Popayán (Cauca), nacida para servir a nuestra comunidad local y convertirse en plataforma de bendición para muchas otras.',
  },
  {
    q: '4. ¿Qué queremos lograr durante los próximos 24 meses?',
    a: 'Consolidar la cultura de discipulado, estructurar el presupuesto y diseño, fortalecer la red de aliados y constructores, y preparar todo para iniciar la primera etapa cuando las condiciones sean adecuadas.',
  },
  {
    q: '5. ¿Cómo se financiará el proyecto?',
    a: 'A través de múltiples canales: comunidad local, constructores de visión, iglesias y aliados, recursos propios de formación y alianzas estratégicas. No recaerá sobre una sola persona.',
  },
  {
    q: '6. ¿Cómo cuidamos que la construcción no sea el centro?',
    a: 'Trabajando en 4 temporadas anuales (Formar, Multiplicar, Construir, Enviar) y manteniendo como principio innegociable: "Construiremos la Casa sin dejar de construir personas".',
  },
  {
    q: '7. ¿Cómo puede participar una persona?',
    a: 'Orando, sirviendo, discipulando a otros, aportando financieramente, conectando contactos estratégicos o compartiendo la visión. Todo aporte es valioso.',
  },
  {
    q: '8. ¿Cómo puedo convertirme en parte de esta visión?',
    a: 'Puedes sumarte hoy mismo a través de nuestro canal directo de WhatsApp, registrar tu interés como voluntario o sembrador de visión, o unirte a nuestras reuniones comunitarias.',
  },
];
