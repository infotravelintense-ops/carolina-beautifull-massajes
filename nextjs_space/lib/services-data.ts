export interface PriceOption {
  duration: string;
  price: number;
}

export interface ServiceData {
  slug: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  benefits: string[];
  duration: string;
  prices: PriceOption[];
  image: string;
  icon: string;
  category: string;
  isSupplementary?: boolean;
}

export const serviceCategories = [
  { id: 'calma', name: 'Calma tu Cuerpo y Mima tu Alma', icon: 'Sparkles' },
  { id: 'entrenamiento', name: 'Antes y Después del Entrenamiento', icon: 'Dumbbell' },
  { id: 'cuidados', name: 'Cuidados del Cuerpo', icon: 'Heart' },
  { id: 'energeticas', name: 'Terapias Energéticas', icon: 'Flame' },
];

export const services: ServiceData[] = [
  // === CALMA TU CUERPO Y MIMA TU ALMA ===
  {
    slug: 'masaje-relajante',
    name: 'Masaje Relajante',
    shortDesc: 'Masaje suave con aceites para relajar cuerpo y mente. Una experiencia de paz absoluta.',
    longDesc: 'Sumérgete en una experiencia de paz absoluta con nuestro masaje relajante. Mediante movimientos suaves y fluidos combinados con aceites esenciales de alta calidad, liberamos la tensión acumulada y te transportamos a un estado de calma profunda. Un acto de cuidado personal que va más allá de un simple masaje: proporcionamos calma, bienestar y una sensación de relajación real.',
    benefits: ['Reduce el estrés y la ansiedad', 'Mejora la calidad del sueño', 'Alivia tensiones musculares', 'Favorece la circulación sanguínea', 'Promueve el bienestar emocional'],
    duration: '60-90 min',
    prices: [{ duration: '60 min', price: 70 }, { duration: '90 min', price: 85 }],
    image: '/images/02_masaje_relajante.jpg',
    icon: 'Sparkles',
    category: 'calma',
  },
  {
    slug: 'aromaterapia',
    name: 'Aromaterapia',
    shortDesc: 'Masaje con aceites esenciales que equilibra cuerpo, mente y espíritu.',
    longDesc: 'Una experiencia sensorial completa que combina el poder del tacto con las propiedades terapéuticas de los aceites esenciales puros. Cada sesión se personaliza seleccionando los aceites más adecuados para tus necesidades: lavanda para la calma, eucalipto para la energía, ylang-ylang para el equilibrio emocional. Una experiencia que va más allá de un simple masaje.',
    benefits: ['Equilibra las emociones', 'Estimula los sentidos', 'Alivia el estrés profundo', 'Mejora el estado de ánimo', 'Hidrata y nutre la piel'],
    duration: '60-90 min',
    prices: [{ duration: '60 min', price: 70 }, { duration: '90 min', price: 85 }],
    image: '/images/09_masaje_holistico.jpg',
    icon: 'Leaf',
    category: 'calma',
  },
  {
    slug: 'masaje-de-autor',
    name: 'Masaje de Autor',
    shortDesc: 'Experiencia exclusiva y personalizada. El masaje signature de Carolina.',
    longDesc: 'El masaje de autor de Carolina es una experiencia única e irrepetible. Combinando más de 10 años de experiencia y técnicas aprendidas en centros especializados y hoteles, Carolina diseña un protocolo exclusivo adaptado a tu cuerpo y necesidades del momento. Una experiencia premium que fusiona lo mejor de cada técnica en un tratamiento a medida que solo unas manos con vocación pueden ofrecer.',
    benefits: ['Experiencia 100% personalizada', 'Combina múltiples técnicas', 'Tratamiento signature exclusivo', 'Máxima efectividad terapéutica', 'Experiencia premium única'],
    duration: '60-90 min',
    prices: [{ duration: '60 min', price: 80 }, { duration: '90 min', price: 100 }],
    image: '/images/12b_masaje_personalizado.jpg',
    icon: 'Star',
    category: 'calma',
  },
  {
    slug: 'masaje-craneal-facial',
    name: 'Masaje Craneal-Facial',
    shortDesc: 'Relaja rostro, cabeza y cuello. Alivio profundo de tensión.',
    longDesc: 'Un tratamiento delicado y profundamente relajante que trabaja los músculos del rostro, cuero cabelludo y zona cervical. Alivia la tensión acumulada por el estrés, reduce las líneas de expresión y proporciona una sensación inmediata de descanso y rejuvenecimiento. Ideal para quienes acumulan tensión en la zona de cabeza y cuello.',
    benefits: ['Alivia la tensión facial y cervical', 'Reduce dolores de cabeza', 'Mejora la circulación facial', 'Efecto rejuvenecedor natural', 'Relajación profunda inmediata'],
    duration: '60 min',
    prices: [{ duration: '60 min', price: 70 }],
    image: '/images/07_masaje_craneo_facial.jpg',
    icon: 'Brain',
    category: 'calma',
  },

  // === ANTES Y DESPUÉS DEL ENTRENAMIENTO ===
  {
    slug: 'descontracturante-espalda',
    name: 'Descontracturante en Espalda',
    shortDesc: 'Masaje firme que alivia contracturas y libera tensión en la espalda.',
    longDesc: 'Este masaje terapéutico se enfoca en disolver contracturas y nudos musculares de la espalda que generan dolor y limitan el movimiento. Con técnicas de presión profunda y fricciones específicas, trabajamos las zonas de mayor tensión para devolverte la libertad de movimiento y el alivio que necesitas. Prevención, recuperación y salud en una sola sesión.',
    benefits: ['Elimina contracturas y nudos', 'Alivia el dolor de espalda', 'Restaura la movilidad', 'Reduce la rigidez muscular', 'Mejora la postura'],
    duration: '60 min',
    prices: [{ duration: '60 min', price: 70 }],
    image: '/images/04_masaje_descontracturante.jpg',
    icon: 'Zap',
    category: 'entrenamiento',
  },
  {
    slug: 'masaje-deportivo',
    name: 'Masaje Deportivo',
    shortDesc: 'Masaje intenso para prevenir lesiones y acelerar la recuperación muscular.',
    longDesc: 'Diseñado específicamente para deportistas y personas activas, este masaje combina técnicas profundas y específicas para preparar la musculatura antes del ejercicio o acelerar la recuperación después del esfuerzo. Trabajamos directamente sobre los grupos musculares más demandados para prevenir lesiones y optimizar el rendimiento. Un servicio esencial para quienes cuidan su cuerpo activamente.',
    benefits: ['Previene lesiones deportivas', 'Acelera la recuperación muscular', 'Aumenta la flexibilidad', 'Reduce la fatiga muscular', 'Mejora el rendimiento deportivo'],
    duration: '60-90 min',
    prices: [{ duration: '60 min', price: 80 }, { duration: '90 min', price: 100 }],
    image: '/images/03_masaje_deportivo.jpg',
    icon: 'Dumbbell',
    category: 'entrenamiento',
  },
  {
    slug: 'descarga-de-piernas',
    name: 'Descarga de Piernas',
    shortDesc: 'Alivia la fatiga y pesadez en piernas tras el ejercicio o largas jornadas.',
    longDesc: 'Sesión intensiva diseñada para liberar la acumulación de ácido láctico y toxinas en las piernas después de la actividad física intensa o largas jornadas de pie. Utilizamos técnicas de amasamiento profundo, percusiones y estiramientos para devolver la vitalidad y ligereza a tus piernas.',
    benefits: ['Elimina el ácido láctico', 'Reduce la fatiga muscular', 'Acelera la recuperación', 'Mejora la elasticidad', 'Previene calambres'],
    duration: '60 min',
    prices: [{ duration: '60 min', price: 70 }],
    image: '/images/05b_descarga_muscular.jpg',
    icon: 'Activity',
    category: 'entrenamiento',
  },

  // === CUIDADOS DEL CUERPO ===
  {
    slug: 'drenaje-linfatico',
    name: 'Drenaje Linfático',
    shortDesc: 'Estimula el sistema linfático, elimina toxinas y reduce hinchazón.',
    longDesc: 'Técnica suave y rítmica que estimula el sistema linfático para eliminar toxinas y líquidos retenidos. Especialmente recomendado para personas con retención de líquidos, postoperatorios o como complemento de tratamientos estéticos. Cada sesión es un paso hacia la depuración integral y el bienestar.',
    benefits: ['Elimina la retención de líquidos', 'Desintoxica el organismo', 'Fortalece el sistema inmune', 'Reduce la celulitis', 'Mejora la circulación linfática'],
    duration: '60 min',
    prices: [{ duration: '60 min', price: 80 }],
    image: '/images/08_drenaje_linfatico.jpg',
    icon: 'Droplets',
    category: 'cuidados',
  },
  {
    slug: 'piernas-ligeras',
    name: 'Piernas Ligeras',
    shortDesc: 'Activa la circulación y alivia la pesadez de piernas.',
    longDesc: 'Tratamiento especializado para mejorar la circulación en las extremidades inferiores. Mediante maniobras ascendentes y técnicas de presoterapia manual, estimulamos el retorno venoso y linfático, aliviando la sensación de piernas cansadas, pesadas e hinchadas. Sensación de ligereza inmediata.',
    benefits: ['Mejora la circulación sanguínea', 'Reduce la hinchazón', 'Alivia piernas cansadas', 'Previene varices', 'Sensación de ligereza inmediata'],
    duration: '60 min',
    prices: [{ duration: '60 min', price: 70 }],
    image: '/images/05_masaje_circulatorio.jpg',
    icon: 'Heart',
    category: 'cuidados',
  },
  {
    slug: 'reflexologia-podal',
    name: 'Reflexología Podal',
    shortDesc: 'Técnica milenaria que equilibra cuerpo y mente a través de los pies.',
    longDesc: 'Técnica milenaria que trabaja los puntos reflejos de los pies, cada uno conectado con un órgano o sistema del cuerpo. A través de presiones precisas en zonas específicas de la planta del pie, estimulamos la capacidad natural de autocuración del organismo, favoreciendo el equilibrio integral.',
    benefits: ['Equilibra los sistemas del cuerpo', 'Reduce el estrés profundamente', 'Mejora la función de órganos', 'Alivia dolores de cabeza', 'Promueve la relajación profunda'],
    duration: '60 min',
    prices: [{ duration: '60 min', price: 70 }],
    image: '/images/06_reflexologia_podal.jpg',
    icon: 'Footprints',
    category: 'cuidados',
  },
  {
    slug: 'exfoliante-corporal',
    name: 'Exfoliante Corporal',
    shortDesc: 'Renueva y suaviza tu piel con productos naturales. Servicio suplementario.',
    longDesc: 'Tratamiento complementario que renueva tu piel eliminando células muertas con exfoliantes naturales. Tu piel quedará suave, luminosa y preparada para absorber mejor los aceites y nutrientes del masaje. Se puede añadir como complemento a cualquier sesión de masaje.',
    benefits: ['Renueva y suaviza la piel', 'Elimina células muertas', 'Mejora la absorción de aceites', 'Mejora la textura cutánea', 'Luminosidad natural'],
    duration: '30 min',
    prices: [{ duration: '30 min', price: 40 }],
    image: '/images/10_exfoliante_corporal.jpg',
    icon: 'Sun',
    category: 'cuidados',
    isSupplementary: true,
  },
  {
    slug: 'presoterapia',
    name: 'Presoterapia',
    shortDesc: 'Tratamiento complementario que activa la circulación y reduce retención.',
    longDesc: 'La presoterapia es un tratamiento complementario que mediante presión controlada estimula el sistema circulatorio y linfático. Ideal como complemento a otros tratamientos, ayuda a eliminar toxinas, reducir la retención de líquidos y mejorar el aspecto de la piel. Se puede añadir a cualquier sesión.',
    benefits: ['Activa la circulación', 'Reduce retención de líquidos', 'Elimina toxinas', 'Mejora el aspecto de la piel', 'Efecto drenante inmediato'],
    duration: '30 min',
    prices: [{ duration: '30 min', price: 30 }],
    image: '/images/12_galeria_spa_1.jpg',
    icon: 'Waves',
    category: 'cuidados',
    isSupplementary: true,
  },

  // === TERAPIAS ENERGÉTICAS ===
  {
    slug: 'reiki',
    name: 'Reiki',
    shortDesc: 'Terapia energética japonesa para reducir estrés y restaurar el equilibrio.',
    longDesc: 'Reiki es una terapia de sanación energética japonesa que canaliza la energía universal a través de las manos del terapeuta. Sin contacto directo, esta práctica restaura el flujo energético natural del cuerpo, promoviendo la auto-sanación física, emocional y espiritual. La energía de Carolina está diseñada para crear desde la calma, desde el tacto consciente.',
    benefits: ['Reduce el estrés profundamente', 'Equilibra los centros energéticos', 'Promueve la auto-sanación', 'Mejora el bienestar emocional', 'Libera bloqueos energéticos'],
    duration: '50 min',
    prices: [{ duration: '50 min', price: 50 }],
    image: '/images/11_reiki.jpg',
    icon: 'Flame',
    category: 'energeticas',
  },
];

export const zones = [
  { name: 'Benalmádena', desc: 'Costa y pueblo' },
  { name: 'Fuengirola', desc: 'Centro y urbanizaciones' },
  { name: 'Mijas', desc: 'Costa y pueblo' },
  { name: 'Marbella', desc: 'Centro y Golden Mile' },
  { name: 'Torremolinos', desc: 'Primera línea de playa' },
  { name: 'Málaga', desc: 'Capital y alrededores' },
];

export const testimonials = [
  {
    name: 'Marta',
    text: 'Carolina me hizo un masaje corporal maravilloso. Sin duda lo recomiendo.',
    rating: 5,
  },
  {
    name: 'Rosita',
    text: 'El masaje me gustó mucho, muy relajante. Las manos de Carolina eran muy suaves y delicadas y salí fenomenal.',
    rating: 5,
  },
  {
    name: 'María Jose',
    text: 'Carolina tiene unas manos cálidas y amorosas. Sin duda volveré a recibir otro masaje.',
    rating: 5,
  },
  {
    name: 'Marcia',
    text: 'Carolina ha sido una maravilla, agradable y atenta. Calidad 100% lo recomiendo.',
    rating: 5,
  },
  {
    name: 'Lucía',
    text: 'Una experiencia increíble. Me sentí como en un spa de lujo pero en la comodidad de mi casa. Carolina es una profesional extraordinaria.',
    rating: 5,
  },
  {
    name: 'Ana',
    text: 'Llevaba meses con contracturas y después de dos sesiones con Carolina noté una mejora espectacular. Totalmente recomendable.',
    rating: 5,
  },
];
