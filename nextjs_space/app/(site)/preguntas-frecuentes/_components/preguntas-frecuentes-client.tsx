'use client'

import { useState } from 'react'
import Link from 'next/link'
import { FadeIn } from '@/components/ui/animate'
import { useTranslation } from '@/lib/language-context'

const faqCategories = [
  {
    titleKey: 'faq.cat.service',
    icon: '💆',
    faqs: [
      {
        q: { es: '¿Cómo funciona el servicio a domicilio?', en: 'How does the home service work?' },
        a: { es: 'Es muy sencillo: contactas con Carolina por WhatsApp o a través del formulario, acordáis día, hora y tipo de masaje. Carolina se desplaza a tu hogar con todo el material necesario (camilla profesional, toallas, aceites esenciales, música relajante) para que tú solo tengas que relajarte y disfrutar.', en: 'It\'s very simple: you contact Carolina via WhatsApp or through the form, agree on day, time and type of massage. Carolina travels to your home with all necessary equipment (professional table, towels, essential oils, relaxing music) so you just have to relax and enjoy.' },
      },
      {
        q: { es: '¿Qué necesito preparar en mi hogar?', en: 'What do I need to prepare at home?' },
        a: { es: 'Solo necesitas un espacio tranquilo con algo de sitio para la camilla (aproximadamente 2x1 metros). Carolina lleva absolutamente todo lo necesario: camilla profesional, sábanas, toallas, aceites y música ambiental. Tú solo tienes que abrir la puerta.', en: 'You just need a quiet space with some room for the table (approximately 2x1 meters). Carolina brings absolutely everything needed: professional table, sheets, towels, oils and ambient music. You just have to open the door.' },
      },
      {
        q: { es: '¿Cuánto dura una sesión?', en: 'How long is a session?' },
        a: { es: 'Depende del tipo de masaje elegido. Las sesiones van desde 30 minutos hasta 90 minutos. Carolina te asesorará sobre la duración ideal según tus necesidades.', en: 'It depends on the type of massage chosen. Sessions range from 30 minutes to 90 minutes. Carolina will advise you on the ideal duration according to your needs.' },
      },
      {
        q: { es: '¿Los masajes son para hombres y mujeres?', en: 'Are massages available for men and women?' },
        a: { es: 'Sí, por supuesto. Los masajes terapéuticos y de bienestar están disponibles para todas las personas que busquen cuidarse y mejorar su salud.', en: 'Yes, of course. Therapeutic and wellness massages are available for everyone looking to take care of themselves and improve their health.' },
      },
      {
        q: { es: '¿Qué tipo de aceites y productos se utilizan?', en: 'What type of oils and products are used?' },
        a: { es: 'Carolina utiliza aceites esenciales de alta calidad, seleccionados según el tipo de masaje. Si tienes alguna alergia o sensibilidad, coméntaselo previamente para adaptar los productos.', en: 'Carolina uses high-quality essential oils, selected according to the type of massage. If you have any allergies or sensitivities, let her know beforehand to adapt the products.' },
      },
    ]
  },
  {
    titleKey: 'faq.cat.booking',
    icon: '📅',
    faqs: [
      {
        q: { es: '¿Cómo puedo reservar una sesión?', en: 'How can I book a session?' },
        a: { es: 'Puedes reservar directamente a través de WhatsApp (602 719 976), por email a carolina@beautifulmassages.es o mediante el formulario de contacto de esta web.', en: 'You can book directly via WhatsApp (602 719 976), by email at carolina@beautifulmassages.es or through the contact form on this website.' },
      },
      {
        q: { es: '¿Con cuánta antelación debo reservar?', en: 'How far in advance should I book?' },
        a: { es: 'Lo ideal es reservar con al menos 24-48 horas de antelación. Si tienes una necesidad urgente, contacta y Carolina intentará acomodarte lo antes posible.', en: 'Ideally book at least 24-48 hours in advance. If you have an urgent need, contact us and Carolina will try to accommodate you as soon as possible.' },
      },
      {
        q: { es: '¿Cómo puedo pagar?', en: 'How can I pay?' },
        a: { es: 'Se acepta efectivo, transferencia bancaria y Bizum. El pago se realiza al finalizar la sesión, salvo en el caso de los bonos que se abonan por adelantado.', en: 'We accept cash, bank transfer and Bizum. Payment is made at the end of the session, except for packages which are paid in advance.' },
      },
      {
        q: { es: '¿Puedo cancelar o cambiar mi cita?', en: 'Can I cancel or change my appointment?' },
        a: { es: 'Sí, puedes cancelar o reprogramar con al menos 24 horas de antelación sin ningún coste.', en: 'Yes, you can cancel or reschedule with at least 24 hours notice at no charge.' },
      },
    ]
  },
  {
    titleKey: 'faq.cat.bonos',
    icon: '🎁',
    faqs: [
      {
        q: { es: '¿Qué es el Bono 5+1?', en: 'What is the 5+1 Package?' },
        a: { es: 'Al comprar un bono de 5 sesiones, te regalamos la 6ª sesión completamente gratis. Ideal para mantener una rutina de bienestar regular.', en: 'When you buy a package of 5 sessions, you get the 6th session completely free. Ideal for maintaining a regular wellness routine.' },
      },
      {
        q: { es: '¿Los bonos tienen fecha de caducidad?', en: 'Do packages have an expiry date?' },
        a: { es: 'Los bonos tienen una validez de 6 meses desde la fecha de compra.', en: 'Packages are valid for 6 months from the date of purchase.' },
      },
      {
        q: { es: '¿Puedo regalar un bono o una sesión?', en: 'Can I gift a package or session?' },
        a: { es: '¡Por supuesto! Las Tarjetas Regalo están disponibles para que sorprendas a tus seres queridos con una experiencia de bienestar única.', en: 'Of course! Gift Cards are available for you to surprise your loved ones with a unique wellness experience.' },
      },
    ]
  },
  {
    titleKey: 'faq.cat.zones',
    icon: '📍',
    faqs: [
      {
        q: { es: '¿En qué zonas ofreces servicio?', en: 'Which areas do you cover?' },
        a: { es: 'Carolina cubre toda la Costa del Sol occidental: Málaga, Torremolinos, Benalmádena, Fuengirola, Mijas, La Cala de Mijas, Marbella y alrededores.', en: 'Carolina covers the entire western Costa del Sol: Málaga, Torremolinos, Benalmádena, Fuengirola, Mijas, La Cala de Mijas, Marbella and surroundings.' },
      },
      {
        q: { es: '¿Hay coste de desplazamiento?', en: 'Is there a travel charge?' },
        a: { es: 'El desplazamiento está incluido en el precio del servicio para todas las zonas de cobertura habituales.', en: 'Travel is included in the service price for all regular coverage areas.' },
      },
      {
        q: { es: '¿También atiendes en hoteles?', en: 'Do you also serve in hotels?' },
        a: { es: 'Sí, Carolina ofrece servicio en viviendas particulares, hoteles, apartamentos turísticos y villas vacacionales.', en: 'Yes, Carolina offers service in private homes, hotels, tourist apartments and holiday villas.' },
      },
    ]
  },
  {
    titleKey: 'faq.cat.health',
    icon: '❤️',
    faqs: [
      {
        q: { es: '¿Puedo recibir un masaje si estoy embarazada?', en: 'Can I receive a massage if I\'m pregnant?' },
        a: { es: 'Los masajes durante el embarazo son posibles a partir del segundo trimestre, siempre con autorización médica.', en: 'Massages during pregnancy are possible from the second trimester, always with medical authorization.' },
      },
      {
        q: { es: '¿Hay alguna contraindicación?', en: 'Are there any contraindications?' },
        a: { es: 'Algunas condiciones como fiebre, infecciones cutáneas o cirugías recientes pueden ser contraindicaciones. Carolina realizará una consulta previa.', en: 'Some conditions such as fever, skin infections or recent surgeries may be contraindications. Carolina will carry out a prior consultation.' },
      },
      {
        q: { es: '¿Los masajes son terapéuticos o solo relajantes?', en: 'Are the massages therapeutic or just relaxing?' },
        a: { es: 'Beautiful Massages ofrece ambas opciones: desde masajes relajantes hasta deportivos, descontracturantes y terapias energéticas como el Reiki.', en: 'Beautiful Massages offers both options: from relaxing massages to sports, deep tissue and energy therapies like Reiki.' },
      },
    ]
  },
]

export function PreguntasFrecuentesClient() {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({})
  const [activeCategory, setActiveCategory] = useState<number | null>(null)
  const { t, lang } = useTranslation()

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const displayedCategories = activeCategory !== null
    ? [faqCategories[activeCategory]]
    : faqCategories

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 sm:py-32 bg-gradient-to-br from-plum-800 via-plum-700 to-plum-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('/images/pattern-dots.svg')] opacity-5" />
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 relative z-10 text-center">
          <FadeIn>
            <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-sm font-medium text-plum-200 mb-6">
              {t('faq.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              {t('faq.title1')} <span className="text-plum-300">{t('faq.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-plum-100 max-w-2xl mx-auto">
              {t('faq.subtitle')}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-plum-50/50 border-b border-plum-100">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => setActiveCategory(null)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === null
                  ? 'bg-plum-700 text-white shadow-lg shadow-plum-300/30'
                  : 'bg-white text-plum-700 hover:bg-plum-100 shadow-sm'
              }`}
            >
              {t('faq.all')}
            </button>
            {faqCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => setActiveCategory(activeCategory === idx ? null : idx)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                  activeCategory === idx
                    ? 'bg-plum-700 text-white shadow-lg shadow-plum-300/30'
                    : 'bg-white text-plum-700 hover:bg-plum-100 shadow-sm'
                }`}
              >
                <span className="mr-1.5">{cat.icon}</span>
                {t(cat.titleKey)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-white to-plum-50/30">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          {displayedCategories.map((category, catIdx) => {
            const realCatIdx = activeCategory !== null ? activeCategory : catIdx
            return (
              <div key={realCatIdx} className="mb-16 last:mb-0">
                <FadeIn delay={catIdx * 0.1}>
                  <div className="flex items-center gap-3 mb-8">
                    <span className="text-3xl">{category.icon}</span>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-plum-900">
                      {t(category.titleKey)}
                    </h2>
                  </div>
                </FadeIn>
                <div className="space-y-4">
                  {category.faqs.map((faq, faqIdx) => {
                    const key = `${realCatIdx}-${faqIdx}`
                    const isOpen = openItems[key] || false
                    return (
                      <FadeIn key={key} delay={faqIdx * 0.05}>
                        <div
                          className={`rounded-2xl bg-white shadow-sm transition-all duration-300 ${
                            isOpen ? 'shadow-lg shadow-plum-200/20 ring-1 ring-plum-200' : 'hover:shadow-md'
                          }`}
                        >
                          <button
                            onClick={() => toggleItem(key)}
                            className="w-full flex items-center justify-between p-6 text-left"
                          >
                            <span className="font-display font-semibold text-lg text-plum-900 pr-4">
                              {faq.q[lang]}
                            </span>
                            <span
                              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                                isOpen
                                  ? 'bg-plum-700 text-white rotate-45'
                                  : 'bg-plum-100 text-plum-700'
                              }`}
                            >
                              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                              </svg>
                            </span>
                          </button>
                          <div
                            className={`overflow-hidden transition-all duration-300 ${
                              isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                            }`}
                          >
                            <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                              {faq.a[lang]}
                            </div>
                          </div>
                        </div>
                      </FadeIn>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-plum-700 via-plum-600 to-plum-800 text-white">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              {t('faq.moreQuestions')}
            </h2>
            <p className="text-lg text-plum-100 max-w-xl mx-auto mb-10">
              {t('faq.moreQuestionsDesc')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/34602719976?text=Hola%20Carolina%2C%20tengo%20una%20duda%20sobre%20tus%20servicios"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-plum-700 rounded-full font-bold text-lg hover:bg-plum-50 transition-all shadow-xl hover:shadow-2xl hover:-translate-y-0.5"
              >
                {t('faq.whatsapp')}
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all"
              >
                {t('faq.contactForm')}
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
