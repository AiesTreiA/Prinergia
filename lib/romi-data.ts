export interface NeuralNode {
  id: string
  name: string
  role: string
  discipline: string
  city: string
  commune: "Las Condes" | "Providencia" | "Ñuñoa" | "Vitacura"
  address: string
  lat: number
  lng: number
  bio: string
  approach: string
  tags: string[]
  // Normalized coordinates (0..100) shaped like a tree canopy / neural crown
  x: number
  y: number
  // Canopy layer: 'trunk' | 'inner' | 'crown'
  layer: "trunk" | "inner" | "crown"
  connections: string[]
  availableForSos: boolean
  sosStatusText?: string
  color: string
  sessionFormats: string[]
}

export interface RegulationVideo {
  id: string
  title: string
  duration: string
  category: "Respiración" | "Meditación" | "Regulación Somática" | "Grounding"
  guideName: string
  description: string
  keywords: string[]
  // Optional YouTube/Vimeo embed URL or local video path
  embedUrl?: string
  steps: string[]
  accentColor: string
}

export const NEURAL_NODES: NeuralNode[] = [
  {
    id: "romi",
    name: "Romi",
    role: "Tejedora de la Red & Guía",
    discipline: "Acompañamiento Integral",
    city: "Providencia, Santiago",
    commune: "Providencia",
    address: "Av. Providencia 1998, Providencia",
    lat: -33.4245,
    lng: -70.6122,
    bio: "Sostiene el pulso de la red, conectando personas con espacios de escucha, regulación emocional y procesos de transformación consciente.",
    approach: "Escucha activa, orientación inicial y derivación amorosa hacia la persona adecuada de la red.",
    tags: ["orientacion", "escucha", "inicio", "red", "acompañamiento", "confusión", "perdido", "empezar"],
    x: 50,
    y: 66,
    layer: "trunk",
    connections: ["camila", "mateo", "valentina", "diego", "sofia"],
    availableForSos: true,
    sosStatusText: "Disponible ahora · 10 min de escucha",
    color: "#38bdf8",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "camila",
    name: "Camila Solís",
    role: "Psicóloga Somática",
    discipline: "Regulación Nerviosa",
    city: "Las Condes, Santiago",
    commune: "Las Condes",
    address: "Av. Apoquindo 4700, Las Condes",
    lat: -33.4135,
    lng: -70.5789,
    bio: "Especialista en sistema nervioso, ansiedad y trauma relacional. Trabaja desde el cuerpo para devolver sensación de seguridad.",
    approach: "Terapia polivagal, respiración consciente y anclaje corporal suave.",
    tags: ["ansiedad", "panico", "estres", "cuerpo", "trauma", "nervios", "miedo", "pecho", "urgencia"],
    x: 32,
    y: 48,
    layer: "inner",
    connections: ["romi", "elena", "lucas", "valentina"],
    availableForSos: true,
    sosStatusText: "Disponible ahora · Contención breve",
    color: "#60a5fa",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "mateo",
    name: "Mateo Alarcón",
    role: "Facilitador de Respiración & Sonido",
    discipline: "Sonoterapia & Breathwork",
    city: "Providencia, Santiago",
    commune: "Providencia",
    address: "Av. Pedro de Valdivia 1783, Providencia",
    lat: -33.4318,
    lng: -70.6089,
    bio: "Acompaña procesos de descanso profundo, insomnio y sobrecarga mental a través de frecuencias armónicas y respiración guiada.",
    approach: "Cuencos tibetanos, pranayama suave y relajación del sistema parasimpático.",
    tags: ["insomnio", "dormir", "sueño", "estres", "respiracion", "calma", "sonido", "mente", "agotamiento"],
    x: 68,
    y: 47,
    layer: "inner",
    connections: ["romi", "sofia", "javier", "clara"],
    availableForSos: true,
    sosStatusText: "En línea · Pausa de respiración 5 min",
    color: "#22d3ee",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "valentina",
    name: "Valentina Ríos",
    role: "Terapeuta de Duelo & Vínculos",
    discipline: "Psicoterapia Humanista",
    city: "Ñuñoa, Santiago",
    commune: "Ñuñoa",
    address: "Av. Irarrázaval 2821, Ñuñoa",
    lat: -33.4543,
    lng: -70.5986,
    bio: "Acompaña procesos de tristeza profunda, duelos, separaciones y crisis vitales desde una presencia cálida y sin juicios.",
    approach: "Psicoterapia centrada en la persona, escritura terapéutica y contención afectiva.",
    tags: ["tristeza", "duelo", "soledad", "llorar", "vinculos", "pareja", "perdida", "depresion", "dolor"],
    x: 42,
    y: 34,
    layer: "inner",
    connections: ["romi", "camila", "elena", "amara"],
    availableForSos: false,
    color: "#818cf8",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "sofia",
    name: "Sofía Méndez",
    role: "Guía de Mindfulness & Meditación",
    discipline: "Meditación Consciente",
    city: "Ñuñoa, Santiago",
    commune: "Ñuñoa",
    address: "Plaza Ñuñoa Norte 1950, Ñuñoa",
    lat: -33.4535,
    lng: -70.5924,
    bio: "Enseña prácticas breves de atención plena para bajar el ruido mental y habitar el presente con amabilidad.",
    approach: "Mindfulness compasivo, escaneo corporal y pausas activas.",
    tags: ["meditacion", "mente", "pensamientos", "sobrepensar", "calma", "enfoque", "estres", "presencia"],
    x: 59,
    y: 32,
    layer: "inner",
    connections: ["romi", "mateo", "amara", "clara"],
    availableForSos: true,
    sosStatusText: "Disponible ahora · Mini meditación guiada",
    color: "#38bdf8",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "diego",
    name: "Diego Paredes",
    role: "Facilitador de Movimiento & Biodanza",
    discipline: "Biodanza & Expresión Corporal",
    city: "Providencia, Santiago",
    commune: "Providencia",
    address: "Av. Ricardo Lyon 1120, Providencia",
    lat: -33.4292,
    lng: -70.6048,
    bio: "Ayuda a reconectar con la vitalidad, la alegría y la tribu a través del movimiento orgánico y la música.",
    approach: "Sesiones grupales e individuales de movimiento consciente y descarga emocional.",
    tags: ["vitalidad", "alegria", "cuerpo", "movimiento", "energia", "comunidad", "tribu", "bloqueo"],
    x: 50,
    y: 45,
    layer: "inner",
    connections: ["romi", "valentina", "sofia"],
    availableForSos: false,
    color: "#2dd4bf",
    sessionFormats: ["Presencial"],
  },
  {
    id: "elena",
    name: "Elena Vargas",
    role: "Terapeuta Floral & Herbolaria",
    discipline: "Medicina Natural",
    city: "Ñuñoa, Santiago",
    commune: "Ñuñoa",
    address: "Av. Simón Bolívar 4210, Ñuñoa",
    lat: -33.4488,
    lng: -70.5795,
    bio: "Acompaña estados emocionales cambiantes con flores de Bach, infusiones adaptógenas y rituales cotidianos de autocuidado.",
    approach: "Botánica emocional y escucha profunda del ritmo vital.",
    tags: ["natural", "flores", "autocuidado", "sensibilidad", "emociones", "calma", "equilibrio"],
    x: 20,
    y: 34,
    layer: "crown",
    connections: ["camila", "valentina", "lucas"],
    availableForSos: false,
    color: "#67e8f9",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "lucas",
    name: "Lucas Herrera",
    role: "Coach Ontológico & Propósito",
    discipline: "Coaching de Vida",
    city: "Las Condes, Santiago",
    commune: "Las Condes",
    address: "Av. Isidora Goyenechea 3120, Las Condes",
    lat: -33.4152,
    lng: -70.6012,
    bio: "Acompaña decisiones importantes, cambios laborales y búsqueda de propósito con conversaciones claras y prácticas.",
    approach: "Preguntas poderosas, diseño de hábitos y claridad emocional.",
    tags: ["proposito", "trabajo", "decision", "cambio", "claridad", "futuro", "estancado", "coaching"],
    x: 25,
    y: 20,
    layer: "crown",
    connections: ["camila", "elena", "amara"],
    availableForSos: false,
    color: "#93c5fd",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "amara",
    name: "Amara Luz",
    role: "Guía de Yoga Restaurativo",
    discipline: "Yoga & Somática",
    city: "Vitacura, Santiago",
    commune: "Vitacura",
    address: "Av. Alonso de Córdova 3890, Vitacura",
    lat: -33.4018,
    lng: -70.5955,
    bio: "Combina posturas suaves, respiración lenta y descanso guiado para soltar tensiones acumuladas en espalda, cuello y mente.",
    approach: "Yoga restaurativo, yoga nidra y movilidad consciente.",
    tags: ["yoga", "tension", "espalda", "descanso", "cuerpo", "insomnio", "suave", "calma"],
    x: 48,
    y: 16,
    layer: "crown",
    connections: ["valentina", "sofia", "lucas", "clara"],
    availableForSos: false,
    color: "#38bdf8",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "clara",
    name: "Clara Nogueira",
    role: "Acompañante en Crisis & Escucha",
    discipline: "Primeros Auxilios Emocionales",
    city: "Vitacura, Santiago",
    commune: "Vitacura",
    address: "Av. Vitacura 5250, Vitacura",
    lat: -33.3942,
    lng: -70.5818,
    bio: "Formada en primeros auxilios psicológicos y escucha compasiva para momentos de desborde o urgencia emocional.",
    approach: "Regulación inmediata, contención verbal y plan de cuidado paso a paso.",
    tags: ["sos", "urgencia", "crisis", "desborde", "ayuda", "panico", "ansiedad", "escucha", "ahora"],
    x: 74,
    y: 22,
    layer: "crown",
    connections: ["sofia", "mateo", "amara", "javier"],
    availableForSos: true,
    sosStatusText: "Disponible ahora · Escucha S.O.S.",
    color: "#34d399",
    sessionFormats: ["Online", "Presencial"],
  },
  {
    id: "javier",
    name: "Javier Soto",
    role: "Terapeuta de Reiki & Energía",
    discipline: "Armonización Energética",
    city: "Las Condes, Santiago",
    commune: "Las Condes",
    address: "Av. Las Condes 7450, Las Condes",
    lat: -33.4048,
    lng: -70.5565,
    bio: "Facilita espacios de silencio, armonización y reconexión interior para personas que sienten fatiga emocional.",
    approach: "Reiki integrativo y visualización guiada.",
    tags: ["energia", "fatiga", "cansancio", "reiki", "silencio", "paz", "armonia"],
    x: 82,
    y: 38,
    layer: "crown",
    connections: ["mateo", "clara"],
    availableForSos: false,
    color: "#60a5fa",
    sessionFormats: ["Online", "Presencial"],
  },
]

export const REGULATION_VIDEOS: RegulationVideo[] = [
  {
    id: "respiracion-478",
    title: "Respiración 4-7-8 para bajar la ansiedad",
    duration: "2 min",
    category: "Respiración",
    guideName: "Mateo Alarcón",
    description:
      "Una técnica simple y fisiológica para activar el freno natural de tu sistema nervioso en menos de dos minutos.",
    keywords: ["ansiedad", "panico", "nervios", "pecho", "respirar", "aire", "agobio", "estres", "urgencia", "sos"],
    steps: [
      "Exhala todo el aire suavemente por la boca.",
      "Inhala por la nariz contando hasta 4.",
      "Sostén el aire suavemente contando hasta 7.",
      "Exhala lento por la boca contando hasta 8. Repite 4 ciclos.",
    ],
    accentColor: "#38bdf8",
  },
  {
    id: "grounding-54321",
    title: "Anclaje 5-4-3-2-1 para volver al presente",
    duration: "3 min",
    category: "Grounding",
    guideName: "Camila Solís",
    description:
      "Ideal cuando los pensamientos se aceleran o sientes desborde. Trae tu atención de vuelta al cuerpo y al entorno.",
    keywords: ["desborde", "pensamientos", "sobrepensar", "panico", "miedo", "crisis", "mente", "mareo", "urgencia"],
    steps: [
      "Nombra 5 cosas que puedas ver a tu alrededor.",
      "Toca y siente 4 texturas distintas (tu ropa, la silla, tus manos).",
      "Escucha 3 sonidos presentes en este momento.",
      "Identifica 2 aromas y 1 sensación de apoyo bajo tus pies.",
    ],
    accentColor: "#818cf8",
  },
  {
    id: "mini-meditacion-calma",
    title: "Mini meditación: Soltar el peso del día",
    duration: "3 min",
    category: "Meditación",
    guideName: "Sofía Méndez",
    description:
      "Una pausa breve con voz suave para aflojar mandíbula, hombros y descansar la mente antes de dormir o tras un día intenso.",
    keywords: ["dormir", "insomnio", "sueño", "cansancio", "agotamiento", "calma", "meditacion", "estres", "noche"],
    steps: [
      "Apoya tu espalda y deja caer los hombros 2 centímetros.",
      "Afloja la mandíbula y despega la lengua del paladar.",
      "Inhala profundo imaginando luz azul suave en tu pecho.",
      "Al exhalar, repite internamente: 'En este instante estoy a salvo'.",
    ],
    accentColor: "#22d3ee",
  },
  {
    id: "descarga-somatica",
    title: "Abrazo mariposa y descarga somática",
    duration: "2 min",
    category: "Regulación Somática",
    guideName: "Clara Nogueira",
    description:
      "Estimulación bilateral suave para acompañar momentos de tristeza, soledad o nudo en la garganta.",
    keywords: ["tristeza", "llorar", "soledad", "duelo", "dolor", "nudo", "corazon", "abrazo", "angustia"],
    steps: [
      "Cruza tus manos sobre el pecho como alas de mariposa.",
      "Da toques alternados y lentos (izquierda, derecha) sobre tus clavículas.",
      "Mantén una respiración cómoda y sin apuro.",
      "Observa cómo baja gradualmente la intensidad en tu pecho.",
    ],
    accentColor: "#34d399",
  },
]

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
}

export function matchNodesAndVideos(input: string): {
  nodeIds: string[]
  videoIds: string[]
  isUrgent: boolean
} {
  const clean = normalizeText(input)
  const urgentTerms = ["sos", "urgencia", "crisis", "panico", "no puedo mas", "desborde", "ayuda ya", "ataque"]
  const isUrgent = urgentTerms.some((term) => clean.includes(term))

  const scoredNodes = NEURAL_NODES.map((node) => {
    let score = 0
    for (const tag of node.tags) {
      if (clean.includes(normalizeText(tag))) score += 2
    }
    if (clean.includes(normalizeText(node.discipline))) score += 3
    if (clean.includes(normalizeText(node.name))) score += 4
    if (isUrgent && node.availableForSos) score += 2
    return { id: node.id, score }
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)

  const nodeIds =
    scoredNodes.length > 0
      ? scoredNodes.slice(0, 3).map((n) => n.id)
      : ["romi", "camila", "sofia"]

  const scoredVideos = REGULATION_VIDEOS.map((video) => {
    let score = 0
    for (const kw of video.keywords) {
      if (clean.includes(normalizeText(kw))) score += 2
    }
    return { id: video.id, score }
  })
    .filter((v) => v.score > 0)
    .sort((a, b) => b.score - a.score)

  const videoIds = scoredVideos.slice(0, 2).map((v) => v.id)

  return { nodeIds, videoIds, isUrgent }
}
