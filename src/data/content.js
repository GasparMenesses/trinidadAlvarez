// Textos del sitio. Las áreas y servicios salen de las publicaciones de @talvarez.abogada
// y la formación, de su perfil de LinkedIn.

export const NAV_LINKS = [
  { id: 'areas', label: 'Áreas' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'como-trabajo', label: 'Cómo trabajo' },
  { id: 'preguntas', label: 'Preguntas' },
  { id: 'contacto', label: 'Contacto' },
]

export const AREAS = [
  {
    id: 'civil',
    title: 'Derecho Civil',
    chip: 'Civil',
    short: 'derecho civil',
    summary: 'Contratos, conflictos entre particulares y reclamos por daños.',
    description:
      'Te asesoro antes de firmar y te represento cuando surge el conflicto: redacción y revisión de contratos, desalojos y reclamos por los daños que sufriste.',
    services: ['Contratos', 'Desalojos', 'Reclamos por daños y perjuicios', 'Accidentes de tránsito'],
  },
  {
    id: 'laboral',
    title: 'Derecho Laboral',
    chip: 'Laboral',
    short: 'derecho laboral',
    summary: 'Conflictos laborales, audiencias y reclamo de créditos.',
    description:
      'Te acompaño en cada instancia del conflicto laboral: desde la audiencia ante el Ministerio hasta el juicio, con una revisión detallada de tu liquidación.',
    services: [
      'Patrocinio en procesos laborales',
      'Audiencias ante el Ministerio de Trabajo',
      'Liquidaciones laborales y reclamo de créditos',
    ],
  },
  {
    id: 'familia',
    title: 'Derecho de Familia',
    chip: 'Familia',
    short: 'derecho de familia',
    summary: 'Divorcios, pensiones, visitas y sucesiones.',
    description:
      'Los temas de familia necesitan, además de conocimiento jurídico, sensibilidad y discreción. Te acompaño buscando soluciones que cuiden a los tuyos.',
    services: ['Divorcios', 'Pensión alimenticia', 'Régimen de visitas', 'Sucesiones y particiones'],
  },
  {
    id: 'administrativo',
    title: 'Derecho Administrativo',
    chip: 'Administrativo',
    short: 'derecho administrativo',
    summary: 'Trámites y reclamos frente al Estado.',
    description:
      'Te represento frente al Estado y sus organismos: gestiones ante BPS, recursos contra resoluciones administrativas, prescripción de deudas y juicios contra el Estado.',
    services: ['Trámites ante BPS', 'Recursos administrativos', 'Prescripción de deudas', 'Juicios contra el Estado'],
  },
]

export const MARQUEE = [
  'Contratos',
  'Desalojos',
  'Daños y perjuicios',
  'Accidentes de tránsito',
  'Procesos laborales',
  'Audiencias en el Ministerio',
  'Liquidaciones laborales',
  'Divorcios',
  'Pensión alimenticia',
  'Régimen de visitas',
  'Sucesiones',
  'Trámites ante BPS',
  'Recursos administrativos',
  'Prescripción de deudas',
  'Juicios contra el Estado',
]

export const DEGREES = [
  { year: '2021', title: 'Procuradora', place: 'Universidad de la República' },
  { year: '2024', title: 'Abogada', place: 'Universidad de la República' },
  { year: 'Hoy', title: 'Ejercicio profesional', place: 'Colonia del Sacramento' },
]

// Formación complementaria (publicación "Formación" de su Instagram).
export const TRAINING = [
  {
    area: 'Procesal',
    items: [
      {
        name: 'Certificación profesional en Derecho Procesal “Práctica Procesal Actualizada”',
        org: 'Facultad de Derecho · Udelar',
      },
    ],
  },
  {
    area: 'Familia',
    items: [
      { name: 'I Jornadas de Derecho de Familia', org: 'Colegio de Abogados del Uruguay' },
      { name: 'Niños/as y adolescentes ante la justicia', org: 'CEPSTRA' },
    ],
  },
  {
    area: 'Penal',
    items: [{ name: 'Curso de Derecho Penal', org: 'Colegio de Abogados del Uruguay' }],
  },
  {
    area: 'Compliance',
    items: [{ name: 'Compliance desde cero', org: 'Colegio de Abogados del Uruguay' }],
  },
]

export const VALUES = [
  {
    icon: 'message',
    title: 'Claridad',
    text: 'Te explico cada paso sin tecnicismos, para que siempre sepas en qué está tu caso.',
  },
  {
    icon: 'heart',
    title: 'Compromiso',
    text: 'Atiendo cada consulta personalmente, con dedicación y seguimiento constante.',
  },
  {
    icon: 'lock',
    title: 'Confidencialidad',
    text: 'Todo lo que me contás queda amparado por el secreto profesional.',
  },
]

export const STEPS = [
  {
    title: 'Me contás tu caso',
    text: 'Escribime desde el formulario, por WhatsApp o por teléfono. Con un breve resumen de tu situación alcanza para empezar.',
  },
  {
    title: 'Analizamos tu situación',
    text: 'Reviso tu documentación y te explico, en un lenguaje claro, cuáles son tus derechos y tus opciones.',
  },
  {
    title: 'Definimos la estrategia',
    text: 'Elegimos juntos el mejor camino para tu caso: una negociación, un acuerdo o el inicio de un proceso.',
  },
  {
    title: 'Te acompaño hasta el final',
    text: 'Seguimiento cercano y comunicación constante en cada etapa, hasta resolver tu tema.',
  },
]

export const FAQS = [
  {
    q: '¿Cómo es la primera consulta?',
    a: 'Podés escribirme desde el formulario de esta web, por WhatsApp o por teléfono, contándome brevemente tu situación. Con esa información coordinamos una reunión para analizar tu caso en profundidad y ver cuáles son los pasos a seguir.',
  },
  {
    q: '¿Qué documentación tengo que llevar?',
    a: 'Toda la que tengas vinculada al tema: contratos, recibos de sueldo, notificaciones, intimaciones, partidas o mensajes. Si no tenés nada a mano, no te preocupes: lo vemos juntos en la primera reunión.',
  },
  {
    q: '¿Cuánto cuestan los honorarios?',
    a: 'Dependen del tipo de asunto y de su complejidad. Antes de avanzar te explico con claridad cuáles van a ser los costos, para que puedas decidir con toda la información.',
  },
  {
    q: '¿Lo que cuento en la consulta es confidencial?',
    a: 'Sí. Todo lo que me cuentes está amparado por el secreto profesional y se usa únicamente para analizar y atender tu caso.',
  },
  {
    q: '¿Cuándo voy a tener respuesta?',
    a: 'Leo y respondo personalmente cada consulta, a la brevedad. Si tu tema es urgente, indicalo en el mensaje o escribime directamente por WhatsApp.',
  },
]
