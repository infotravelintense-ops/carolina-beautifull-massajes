'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FadeIn, Stagger, StaggerItem, HoverLift } from '@/components/ui/animate'
import { CounterAnimation } from '@/components/counter-animation'
import { testimonials } from '@/lib/services-data'
import { Star, Phone, ArrowRight, Quote, Users, Award, Heart } from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

export function TestimoniosClient() {
  const { t } = useTranslation()
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/12_galeria_spa_1.jpg"
            alt="Ambiente de spa relajante"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <Star className="w-4 h-4 text-plum-400" />
              {t('testimonials.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {t('testimonials.title1')} <span className="text-plum-400">{t('testimonials.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {t('testimonials.subtitle')}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 bg-plum-700 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-8 text-center">
            <FadeIn>
              <div className="text-3xl sm:text-4xl font-display font-bold">
                <CounterAnimation end={500} suffix="+" />
              </div>
              <p className="text-plum-100 text-sm mt-1">Clientes satisfechos</p>
            </FadeIn>
            <FadeIn delay={0.1}>
              <div className="text-3xl sm:text-4xl font-display font-bold">5.0</div>
              <div className="flex justify-center gap-0.5 mt-1">
                {[1, 2, 3, 4, 5]?.map((i: number) => (
                  <Star key={i} className="w-4 h-4 text-plum-200 fill-plum-200" />
                ))}
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="text-3xl sm:text-4xl font-display font-bold">100%</div>
              <p className="text-plum-100 text-sm mt-1">Recomendación</p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ALL TESTIMONIALS */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials?.map((t: any, i: number) => (
              <StaggerItem key={i}>
                <HoverLift>
                  <div className="p-8 rounded-xl bg-card shadow-sm hover:shadow-md transition-all h-full flex flex-col relative">
                    <Quote className="w-8 h-8 text-plum-200 mb-4" />
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t?.rating ?? 5 })?.map((_: any, j: number) => (
                        <Star key={j} className="w-5 h-5 text-plum-400 fill-plum-400" />
                      ))}
                    </div>
                    <p className="text-foreground/80 leading-relaxed italic flex-1 mb-6 text-lg">
                      &ldquo;{t?.text ?? ''}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-plum-100 flex items-center justify-center">
                        <span className="font-display font-bold text-plum-700">
                          {(t?.name ?? 'A')?.charAt?.(0) ?? 'A'}
                        </span>
                      </div>
                      <div>
                        <p className="font-display font-semibold text-plum-700">{t?.name ?? ''}</p>
                        <p className="text-xs text-muted-foreground">Cliente verificada</p>
                      </div>
                    </div>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-plum-700 via-plum-600 to-plum-800 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              ¿Quieres ser la próxima en opinar?
            </h2>
            <p className="text-lg text-plum-100 max-w-xl mx-auto mb-10">
              Reserva tu sesión y vive la experiencia Beautiful Massages.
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
