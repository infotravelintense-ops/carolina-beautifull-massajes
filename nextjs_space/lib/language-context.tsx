'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

type Language = 'es' | 'en'

interface LanguageContextType {
  lang: Language
  setLang: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'es',
  setLang: () => {},
  t: (key: string) => key,
})

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>('es')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem('bm-lang') as Language
    if (saved === 'en' || saved === 'es') {
      setLangState(saved)
    }
  }, [])

  const setLang = (l: Language) => {
    setLangState(l)
    localStorage.setItem('bm-lang', l)
  }

  const t = (key: string): string => {
    const dict = lang === 'en' ? en : es
    return (dict as any)[key] ?? (es as any)[key] ?? key
  }

  return (
    <LanguageContext.Provider value={{ lang: mounted ? lang : 'es', setLang, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useTranslation() {
  return useContext(LanguageContext)
}

export { type Language }

// ============ SPANISH ============
const es: Record<string, string> = {
  // Nav
  'nav.inicio': 'Inicio',
  'nav.sobreMi': 'Sobre Mí',
  'nav.servicios': 'Servicios',
  'nav.testimonios': 'Testimonios',
  'nav.galeria': 'Galería',
  'nav.zonas': 'Zonas',
  'nav.faq': 'FAQ',
  'nav.contacto': 'Contacto',
  'nav.reservar': 'Reservar',

  // Hero
  'hero.badge': 'Wellness Experience · Costa del Sol',
  'hero.title1': 'Ábrete al arte del',
  'hero.title2': 'masaje',
  'hero.subtitle': 'Beautiful Massages te lleva la experiencia del spa directamente a tu hogar. Calma, bienestar y una sensación de relajación real.',
  'hero.cta': 'Reserva tu Sesión',
  'hero.cta2': 'Descubre Nuestros Servicios',

  // Stats
  'stats.experience': 'Años de Experiencia',
  'stats.clients': 'Clientes Satisfechos',
  'stats.services': 'Tipos de Masaje',
  'stats.zones': 'Zonas Costa del Sol',

  // How it works
  'how.badge': 'Proceso sencillo',
  'how.title1': '¿Cómo',
  'how.title2': 'funciona',
  'how.subtitle': 'Reservar tu masaje a domicilio es muy fácil. En solo 3 pasos estarás disfrutando de una experiencia de spa en la comodidad de tu hogar.',
  'how.step1.title': 'Contáctanos',
  'how.step1.desc': 'Escríbenos por WhatsApp o rellena el formulario de contacto. Cuéntanos qué necesitas y te asesoraremos sobre el masaje ideal para ti.',
  'how.step2.title': 'Reserva tu Cita',
  'how.step2.desc': 'Acordamos día, hora y lugar. Nos adaptamos a tu agenda para que sea lo más cómodo posible. Sin desplazamientos ni esperas.',
  'how.step3.title': 'Disfruta',
  'how.step3.desc': 'Carolina llega a tu hogar con todo el material profesional. Solo tienes que relajarte y disfrutar de una experiencia de bienestar única.',

  // Why choose us
  'why.badge': '¿Por qué elegirnos?',
  'why.title1': 'Bienestar',
  'why.title2': 'premium',
  'why.title3': 'en tu hogar',
  'why.subtitle': 'Mi energía está diseñada para crear desde la calma, desde el tacto consciente, poniéndome al servicio de tu bienestar.',
  'why.item1.title': 'A Domicilio',
  'why.item1.desc': 'Nos desplazamos a tu hogar en toda la Costa del Sol. Sin estrés, sin preocupaciones.',
  'why.item2.title': 'Horario Flexible',
  'why.item2.desc': 'Adaptamos el horario a tus necesidades. Tu bienestar no entiende de horarios.',
  'why.item3.title': 'Experiencia Premium',
  'why.item3.desc': 'Más de 10 años de experiencia en centros especializados y hoteles. Ética, honestidad y autenticidad.',
  'why.item4.title': 'Experiencia Personalizada',
  'why.item4.desc': 'Cada persona, cada cuerpo y cada historia son únicos. Tu sesión se adapta a ti.',
  'why.item5.title': 'Acompañamiento',
  'why.item5.desc': 'Un acto de cuidado personal, prevención, recuperación y salud. Voy más allá de un simple masaje.',
  'why.item6.title': 'Bonos y Sesiones',
  'why.item6.desc': 'Sesiones 1 a 1 y venta de bonos especiales 5+1. Invierte en tu bienestar continuado.',

  // Services section
  'services.badge': 'Nuestros Servicios',
  'services.title1': 'Servicios',
  'services.title2': 'Destacados',
  'services.subtitle': 'Descubre nuestras técnicas de masaje, diseñadas para proporcionar calma, bienestar y una sensación de relajación real.',
  'services.viewAll': 'Ver Todos los Servicios',
  'services.consult': 'Consultar',
  'services.from': 'desde',

  // Bono section
  'bono.title1': 'Bono',
  'bono.title2': '5+1',
  'bono.subtitle': 'Compra un bono de 5 sesiones y te regalamos la 6ª. Invierte en tu bienestar y ahorra al mismo tiempo.',
  'bono.gift': 'Tarjeta Regalo',
  'bono.giftDesc': 'Sorprende a tus seres queridos con una experiencia de bienestar única.',
  'bono.cta': 'Información sobre Bonos',

  // Testimonials
  'test.badge': 'Lo que dicen nuestros clientes',
  'test.title1': 'Experiencias',
  'test.title2': 'reales',

  // CTA final
  'cta.title': 'Reserva tu sesión hoy',
  'cta.subtitle': 'Reserva tu sesión hoy y descubre por qué cientos de clientes en la Costa del Sol confían en Carolina.',
  'cta.button': 'Reserva tu Sesión',
  'cta.call': 'Llámanos',

  // Footer
  'footer.nav': 'Navegación',
  'footer.contact': 'Contacto',
  'footer.legal': 'Legal',
  'footer.rights': 'Todos los derechos reservados.',
  'footer.zonas': 'Zonas de Cobertura',

  // Contact page
  'contact.badge': 'Contacto',
  'contact.title1': 'Hablemos de tu',
  'contact.title2': 'bienestar',
  'contact.subtitle': 'Estamos aquí para ayudarte. Contáctanos y te asesoraremos sobre el masaje perfecto para ti.',
  'contact.name': 'Nombre completo',
  'contact.email': 'Email',
  'contact.phone': 'Teléfono',
  'contact.service': 'Servicio de interés',
  'contact.selectService': 'Selecciona un servicio',
  'contact.message': 'Mensaje',
  'contact.messagePlaceholder': 'Cuéntanos en qué podemos ayudarte...',
  'contact.privacy': 'Acepto la',
  'contact.privacyLink': 'política de privacidad',
  'contact.submit': 'Enviar Mensaje',
  'contact.sending': 'Enviando...',
  'contact.success': '¡Mensaje enviado!',
  'contact.successDesc': 'Gracias por contactarnos. Te responderemos lo antes posible.',
  'contact.sendAnother': 'Enviar otro mensaje',
  'contact.info': 'Información de Contacto',
  'contact.schedule': 'Horario',
  'contact.scheduleValue': 'Lunes a Sábado: 9:00 - 21:00',
  'contact.location': 'Zona de cobertura',
  'contact.locationValue': 'Costa del Sol, Málaga',
  'contact.whatsapp': 'WhatsApp',
  'contact.emailLabel': 'Email',

  // About page
  'about.badge': 'Conoce a Carolina',
  'about.title1': 'Pasión por el',
  'about.title2': 'bienestar',
  'about.subtitle': 'Más de 10 años dedicada al arte del masaje terapéutico, con experiencia en centros especializados y hoteles de prestigio.',
  'about.story': 'Mi Historia',
  'about.storyText': 'La idea de ofrecer mi talento y ayudar a los demás nació de una vocación profunda por el bienestar. Con más de 10 años de experiencia y colaboraciones en centros especializados y hoteles, decidí llevar la experiencia del spa directamente a tu hogar.',
  'about.philosophy': 'Mi Filosofía',
  'about.philosophyText': 'Trabajo desde la ética, la honestidad y la autenticidad. Mi energía está diseñada para crear desde la calma, desde el tacto consciente, poniéndome al servicio de tu bienestar.',
  'about.values': 'Valores',

  // Testimonials page
  'testimonials.badge': 'Testimonios',
  'testimonials.title1': 'Lo que dicen nuestros',
  'testimonials.title2': 'clientes',
  'testimonials.subtitle': 'Descubre las experiencias de quienes ya han confiado en Beautiful Massages.',

  // Gallery
  'gallery.badge': 'Galería',
  'gallery.title1': 'Momentos de',
  'gallery.title2': 'bienestar',
  'gallery.subtitle': 'Una muestra visual de la experiencia Beautiful Massages.',
  'gallery.all': 'Todas',

  // Zones
  'zones.badge': 'Zonas de Cobertura',
  'zones.title1': 'Llevamos el bienestar a tu',
  'zones.title2': 'hogar',
  'zones.subtitle': 'Servicio a domicilio en toda la Costa del Sol occidental.',

  // FAQ
  'faq.badge': 'Resolvemos tus dudas',
  'faq.title1': 'Preguntas',
  'faq.title2': 'Frecuentes',
  'faq.subtitle': 'Todo lo que necesitas saber sobre los masajes a domicilio de Beautiful Massages',
  'faq.all': 'Todas las preguntas',
  'faq.moreQuestions': '¿Tienes más preguntas?',
  'faq.moreQuestionsDesc': 'No dudes en contactar con Carolina. Estará encantada de resolver cualquier duda y ayudarte a elegir el masaje perfecto para ti.',
  'faq.whatsapp': 'Escríbenos por WhatsApp',
  'faq.contactForm': 'Formulario de Contacto',

  // FAQ Categories
  'faq.cat.service': 'Sobre el Servicio',
  'faq.cat.booking': 'Reservas y Pagos',
  'faq.cat.bonos': 'Bonos y Promociones',
  'faq.cat.zones': 'Zonas y Desplazamiento',
  'faq.cat.health': 'Salud y Contraindicaciones',

  // Services page
  'servicesPage.badge': 'Carta de Servicios',
  'servicesPage.title1': 'Nuestros',
  'servicesPage.title2': 'Masajes',
  'servicesPage.subtitle': 'Descubre nuestra carta completa de masajes terapéuticos y tratamientos de bienestar, diseñados para proporcionarte calma, recuperación y una experiencia premium en la comodidad de tu hogar.',

  // Cookie banner
  'cookie.text': 'Utilizamos cookies propias y de terceros para mejorar tu experiencia.',
  'cookie.accept': 'Aceptar',
  'cookie.reject': 'Rechazar',
  'cookie.more': 'Más info',

  // WhatsApp
  'whatsapp.tooltip': '¿Hablamos?',
}

// ============ ENGLISH ============
const en: Record<string, string> = {
  // Nav
  'nav.inicio': 'Home',
  'nav.sobreMi': 'About Me',
  'nav.servicios': 'Services',
  'nav.testimonios': 'Testimonials',
  'nav.galeria': 'Gallery',
  'nav.zonas': 'Areas',
  'nav.faq': 'FAQ',
  'nav.contacto': 'Contact',
  'nav.reservar': 'Book Now',

  // Hero
  'hero.badge': 'Wellness Experience · Costa del Sol',
  'hero.title1': 'Open yourself to the art of',
  'hero.title2': 'massage',
  'hero.subtitle': 'Beautiful Massages brings the spa experience directly to your home. Calm, wellness and a real sense of relaxation.',
  'hero.cta': 'Book Your Session',
  'hero.cta2': 'Discover Our Services',

  // Stats
  'stats.experience': 'Years of Experience',
  'stats.clients': 'Happy Clients',
  'stats.services': 'Massage Types',
  'stats.zones': 'Costa del Sol Areas',

  // How it works
  'how.badge': 'Simple process',
  'how.title1': 'How does it',
  'how.title2': 'work',
  'how.subtitle': 'Booking your home massage is very easy. In just 3 steps you will be enjoying a spa experience in the comfort of your home.',
  'how.step1.title': 'Contact Us',
  'how.step1.desc': 'Write to us on WhatsApp or fill in the contact form. Tell us what you need and we will advise you on the ideal massage for you.',
  'how.step2.title': 'Book Your Appointment',
  'how.step2.desc': 'We agree on day, time and place. We adapt to your schedule to make it as comfortable as possible. No travel, no waiting.',
  'how.step3.title': 'Enjoy',
  'how.step3.desc': 'Carolina arrives at your home with all professional equipment. You just have to relax and enjoy a unique wellness experience.',

  // Why choose us
  'why.badge': 'Why choose us?',
  'why.title1': 'Premium',
  'why.title2': 'wellness',
  'why.title3': 'at your home',
  'why.subtitle': 'My energy is designed to create from calmness, from conscious touch, putting myself at the service of your wellbeing.',
  'why.item1.title': 'Home Service',
  'why.item1.desc': 'We travel to your home across the Costa del Sol. No stress, no worries.',
  'why.item2.title': 'Flexible Schedule',
  'why.item2.desc': 'We adapt the schedule to your needs. Your wellbeing knows no timetable.',
  'why.item3.title': 'Premium Experience',
  'why.item3.desc': 'Over 10 years of experience in specialized centers and hotels. Ethics, honesty and authenticity.',
  'why.item4.title': 'Personalized Experience',
  'why.item4.desc': 'Every person, every body and every story is unique. Your session adapts to you.',
  'why.item5.title': 'Guidance',
  'why.item5.desc': 'An act of personal care, prevention, recovery and health. I go beyond a simple massage.',
  'why.item6.title': 'Packages & Sessions',
  'why.item6.desc': '1-to-1 sessions and special 5+1 packages. Invest in your continued wellbeing.',

  // Services section
  'services.badge': 'Our Services',
  'services.title1': 'Featured',
  'services.title2': 'Services',
  'services.subtitle': 'Discover our massage techniques, designed to provide calm, wellbeing and a real sense of relaxation.',
  'services.viewAll': 'View All Services',
  'services.consult': 'Enquire',
  'services.from': 'from',

  // Bono section
  'bono.title1': 'Package',
  'bono.title2': '5+1',
  'bono.subtitle': 'Buy a package of 5 sessions and get the 6th free. Invest in your wellbeing and save at the same time.',
  'bono.gift': 'Gift Card',
  'bono.giftDesc': 'Surprise your loved ones with a unique wellness experience.',
  'bono.cta': 'Package Information',

  // Testimonials
  'test.badge': 'What our clients say',
  'test.title1': 'Real',
  'test.title2': 'experiences',

  // CTA final
  'cta.title': 'Book your session today',
  'cta.subtitle': 'Book your session today and discover why hundreds of clients on the Costa del Sol trust Carolina.',
  'cta.button': 'Book Your Session',
  'cta.call': 'Call Us',

  // Footer
  'footer.nav': 'Navigation',
  'footer.contact': 'Contact',
  'footer.legal': 'Legal',
  'footer.rights': 'All rights reserved.',
  'footer.zonas': 'Coverage Areas',

  // Contact page
  'contact.badge': 'Contact',
  'contact.title1': "Let's talk about your",
  'contact.title2': 'wellbeing',
  'contact.subtitle': 'We are here to help. Contact us and we will advise you on the perfect massage for you.',
  'contact.name': 'Full name',
  'contact.email': 'Email',
  'contact.phone': 'Phone',
  'contact.service': 'Service of interest',
  'contact.selectService': 'Select a service',
  'contact.message': 'Message',
  'contact.messagePlaceholder': 'Tell us how we can help you...',
  'contact.privacy': 'I accept the',
  'contact.privacyLink': 'privacy policy',
  'contact.submit': 'Send Message',
  'contact.sending': 'Sending...',
  'contact.success': 'Message sent!',
  'contact.successDesc': 'Thank you for contacting us. We will get back to you as soon as possible.',
  'contact.sendAnother': 'Send another message',
  'contact.info': 'Contact Information',
  'contact.schedule': 'Schedule',
  'contact.scheduleValue': 'Monday to Saturday: 9:00 - 21:00',
  'contact.location': 'Coverage area',
  'contact.locationValue': 'Costa del Sol, Málaga',
  'contact.whatsapp': 'WhatsApp',
  'contact.emailLabel': 'Email',

  // About page
  'about.badge': 'Meet Carolina',
  'about.title1': 'Passion for',
  'about.title2': 'wellbeing',
  'about.subtitle': 'Over 10 years dedicated to the art of therapeutic massage, with experience in specialized centers and prestigious hotels.',
  'about.story': 'My Story',
  'about.storyText': 'The idea of offering my talent and helping others was born from a deep vocation for wellbeing. With over 10 years of experience and collaborations in specialized centers and hotels, I decided to bring the spa experience directly to your home.',
  'about.philosophy': 'My Philosophy',
  'about.philosophyText': 'I work from ethics, honesty and authenticity. My energy is designed to create from calmness, from conscious touch, putting myself at the service of your wellbeing.',
  'about.values': 'Values',

  // Testimonials page
  'testimonials.badge': 'Testimonials',
  'testimonials.title1': 'What our',
  'testimonials.title2': 'clients say',
  'testimonials.subtitle': 'Discover the experiences of those who have already trusted Beautiful Massages.',

  // Gallery
  'gallery.badge': 'Gallery',
  'gallery.title1': 'Moments of',
  'gallery.title2': 'wellbeing',
  'gallery.subtitle': 'A visual showcase of the Beautiful Massages experience.',
  'gallery.all': 'All',

  // Zones
  'zones.badge': 'Coverage Areas',
  'zones.title1': 'We bring wellness to your',
  'zones.title2': 'home',
  'zones.subtitle': 'Home service across the western Costa del Sol.',

  // FAQ
  'faq.badge': 'We answer your questions',
  'faq.title1': 'Frequently Asked',
  'faq.title2': 'Questions',
  'faq.subtitle': 'Everything you need to know about Beautiful Massages home massage service',
  'faq.all': 'All questions',
  'faq.moreQuestions': 'Have more questions?',
  'faq.moreQuestionsDesc': 'Do not hesitate to contact Carolina. She will be happy to answer any questions and help you choose the perfect massage for you.',
  'faq.whatsapp': 'Write us on WhatsApp',
  'faq.contactForm': 'Contact Form',

  // FAQ Categories
  'faq.cat.service': 'About the Service',
  'faq.cat.booking': 'Bookings & Payments',
  'faq.cat.bonos': 'Packages & Promotions',
  'faq.cat.zones': 'Areas & Travel',
  'faq.cat.health': 'Health & Contraindications',

  // Services page
  'servicesPage.badge': 'Service Menu',
  'servicesPage.title1': 'Our',
  'servicesPage.title2': 'Massages',
  'servicesPage.subtitle': 'Discover our complete menu of therapeutic massages and wellness treatments, designed to provide you with calm, recovery and a premium experience in the comfort of your home.',

  // Cookie banner
  'cookie.text': 'We use our own and third-party cookies to improve your experience.',
  'cookie.accept': 'Accept',
  'cookie.reject': 'Reject',
  'cookie.more': 'More info',

  // WhatsApp
  'whatsapp.tooltip': 'Chat with us!',
}
