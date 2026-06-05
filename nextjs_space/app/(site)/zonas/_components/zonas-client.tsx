'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FadeIn, SlideIn, Stagger, StaggerItem, HoverLift } from '@/components/ui/animate'
import { zones } from '@/lib/services-data'
import { MapPin, Phone, ArrowRight, Navigation, Sun, Palmtree, CheckCircle2 } from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

export function ZonasClient() {
  const { t } = useTranslation()
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/15_costa_del_sol.jpg"
            alt="Vista panorámica de la Costa del Sol"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <MapPin className="w-4 h-4 text-plum-400" />
              {t('zones.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {t('zones.title1')} <span className="text-plum-400">{t('zones.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {t('zones.subtitle')}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ZONES GRID */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Estamos en <span className="text-plum-700">toda la Costa</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Nos desplazamos a tu domicilio con todo lo necesario para tu sesión.
              </p>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {zones?.map((zone: any, i: number) => (
              <StaggerItem key={i}>
                <HoverLift>
                  <div className="p-8 rounded-xl bg-card shadow-sm hover:shadow-md transition-all h-full">
                    <div className="w-12 h-12 rounded-lg bg-plum-100 flex items-center justify-center mb-4">
                      <MapPin className="w-6 h-6 text-plum-700" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{zone?.name ?? ''}</h3>
                    <p className="text-muted-foreground mb-4">{zone?.desc ?? ''}</p>
                    <a
                      href={`https://wa.me/34602719976?text=Hola%20Carolina%2C%20estoy%20en%20${encodeURIComponent(zone?.name ?? '')}%20y%20me%20gustar%C3%ADa%20reservar%20un%20masaje`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-plum-700 text-sm font-medium hover:underline"
                    >
                      <Phone className="w-4 h-4" />
                      Reservar en {zone?.name ?? ''}
                    </a>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 sm:py-28 bg-muted/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                ¿Cómo <span className="text-plum-700">funciona</span>?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                Reservar tu masaje a domicilio es muy sencillo.
              </p>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '1', title: 'Contáctanos', desc: 'Escríbenos por WhatsApp o usa el formulario de contacto.' },
              { step: '2', title: 'Elige tu masaje', desc: 'Te asesoramos para elegir el tratamiento ideal para ti.' },
              { step: '3', title: 'Agenda tu cita', desc: 'Escoge el día y la hora que mejor te convenga.' },
              { step: '4', title: 'Disfruta', desc: 'Carolina llega a tu hogar con todo lo necesario.' },
            ]?.map((item: any, i: number) => (
              <StaggerItem key={i}>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-plum-700 text-white flex items-center justify-center mx-auto mb-4">
                    <span className="font-display text-2xl font-bold">{item?.step ?? ''}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">{item?.title ?? ''}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item?.desc ?? ''}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Preguntas <span className="text-plum-700">Frecuentes</span>
              </h2>
            </div>
          </FadeIn>
          <div className="space-y-4">
            {[
              { q: '¿Qué necesito preparar en mi hogar?', a: 'Solo un espacio tranquilo y una superficie cómoda. Carolina lleva camilla, toallas, aceites y todo lo necesario para tu sesión.' },
              { q: '¿Cuánto dura una sesión?', a: 'Depende del tipo de masaje. Las sesiones van desde 30 minutos hasta 90 minutos. Carolina te asesorará sobre la duración ideal.' },
              { q: '¿Cómo puedo pagar?', a: 'Aceptamos efectivo y transferencia bancaria. El pago se realiza al finalizar la sesión.' },
              { q: '¿Puedo cancelar o cambiar mi cita?', a: 'Sí, puedes cancelar o reprogramar con al menos 24 horas de antelación sin ningún coste.' },
              { q: '¿Hay coste de desplazamiento?', a: 'El servicio a domicilio está incluido en el precio en todas las zonas de cobertura de la Costa del Sol.' },
              { q: '¿Realizas masajes a hombres y mujeres?', a: 'Sí, los masajes están disponibles para todas las personas que busquen bienestar y relajación.' },
            ]?.map((faq: any, i: number) => (
              <FadeIn key={i} delay={i * 0.05}>
                <details className="group rounded-xl bg-card shadow-sm hover:shadow-md transition-all">
                  <summary className="flex items-center justify-between p-6 cursor-pointer font-display font-semibold text-lg list-none">
                    {faq?.q ?? ''}
                    <span className="text-plum-700 ml-4 transition-transform group-open:rotate-45 text-2xl">+</span>
                  </summary>
                  <div className="px-6 pb-6 text-muted-foreground leading-relaxed">
                    {faq?.a ?? ''}
                  </div>
                </details>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-plum-700 via-plum-600 to-plum-800 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              ¿Estás en la Costa del Sol?
            </h2>
            <p className="text-lg text-plum-100 max-w-xl mx-auto mb-10">
              No importa dónde estés, Carolina lleva el bienestar hasta tu puerta.
            </p>
            <a
              href="https://wa.me/34602719976"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-plum-700 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Reservar Ahora
            </a>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
