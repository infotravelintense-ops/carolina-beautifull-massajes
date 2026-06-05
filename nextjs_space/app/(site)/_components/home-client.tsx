'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { FadeIn, SlideIn, Stagger, StaggerItem, HoverLift } from '@/components/ui/animate'
import { CounterAnimation } from '@/components/counter-animation'
import { services, testimonials } from '@/lib/services-data'
import { useTranslation } from '@/lib/language-context'
import {
  Sparkles, ArrowRight, Star, MapPin, Clock, Shield,
  Heart, Phone, Award, Users, Calendar, ChevronRight,
  Leaf, Gift
} from 'lucide-react'

const heroImage = '/images/01_hero_background.jpg'
const featuredServices = services?.slice(0, 6) ?? []

export function HomeClient() {
  const { t } = useTranslation()

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-[100vh] flex items-center justify-center">
        <div className="absolute inset-0">
          <Image
            src={heroImage}
            alt="Ambiente relajante de masaje terapéutico con iluminación cálida"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white py-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="mb-8">
              <Image
                src="/images/logo_beautifulmassages.jpeg"
                alt="Beautiful Massages - Logo"
                width={200}
                height={200}
                className="mx-auto w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 rounded-full shadow-2xl shadow-black/40 ring-4 ring-white/20"
                priority
              />
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <Sparkles className="w-4 h-4 text-plum-400" />
              <span className="text-sm font-medium text-white/90">{t('hero.badge')}</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              {t('hero.title1')} <span className="text-plum-400">{t('hero.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20gustar%C3%ADa%20reservar%20una%20sesi%C3%B3n"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-plum-600 hover:bg-plum-700 text-white rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                {t('hero.cta')}
              </a>
              <Link
                href="/servicios"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white rounded-full text-lg font-medium transition-all"
              >
                {t('hero.cta2')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        </div>
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="w-6 h-10 border-2 border-white/40 rounded-full flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-white/60 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-gradient-to-r from-plum-700 via-plum-600 to-plum-700 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { end: 500, suffix: '+', labelKey: 'stats.clients', icon: Users },
              { end: 10, suffix: '+', labelKey: 'stats.experience', icon: Award },
              { end: 13, suffix: '', labelKey: 'stats.services', icon: Heart },
              { end: 6, suffix: '', labelKey: 'stats.zones', icon: MapPin },
            ]?.map((stat: any, i: number) => {
              const Icon = stat?.icon ?? Users
              return (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="flex flex-col items-center gap-2">
                    <Icon className="w-8 h-8 text-plum-200 mb-2" />
                    <div className="text-3xl sm:text-4xl">
                      <CounterAnimation end={stat?.end ?? 0} suffix={stat?.suffix ?? ''} />
                    </div>
                    <p className="text-plum-100 text-sm sm:text-base">{t(stat?.labelKey ?? '')}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-4">
                <Calendar className="w-4 h-4" />
                {t('how.badge')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                {t('how.title1')} <span className="text-plum-700">{t('how.title2')}</span>?
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                {t('how.subtitle')}
              </p>
            </div>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-24 left-[20%] right-[20%] h-0.5 bg-gradient-to-r from-plum-200 via-plum-400 to-plum-200" />
            {[
              { step: '01', icon: Phone, titleKey: 'how.step1.title', descKey: 'how.step1.desc' },
              { step: '02', icon: Calendar, titleKey: 'how.step2.title', descKey: 'how.step2.desc' },
              { step: '03', icon: Sparkles, titleKey: 'how.step3.title', descKey: 'how.step3.desc' },
            ]?.map((item: any, i: number) => {
              const Icon = item?.icon ?? Heart
              return (
                <FadeIn key={i} delay={i * 0.15}>
                  <div className="relative text-center">
                    <div className="relative z-10 w-16 h-16 rounded-full bg-plum-700 text-white flex items-center justify-center mx-auto mb-6 shadow-lg shadow-plum-300/30">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-5xl font-bold text-plum-100 absolute top-0 right-8 font-display">{item?.step ?? ''}</span>
                    <h3 className="font-display text-xl font-semibold mb-3">{t(item?.titleKey ?? '')}</h3>
                    <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">{t(item?.descKey ?? '')}</p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-20 sm:py-28 bg-muted/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-4">
                <Shield className="w-4 h-4" />
                {t('why.badge')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                {t('why.title1')} <span className="text-plum-700">{t('why.title2')}</span> {t('why.title3')}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                {t('why.subtitle')}
              </p>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: MapPin, titleKey: 'why.item1.title', descKey: 'why.item1.desc' },
              { icon: Clock, titleKey: 'why.item2.title', descKey: 'why.item2.desc' },
              { icon: Shield, titleKey: 'why.item3.title', descKey: 'why.item3.desc' },
              { icon: Heart, titleKey: 'why.item4.title', descKey: 'why.item4.desc' },
              { icon: Leaf, titleKey: 'why.item5.title', descKey: 'why.item5.desc' },
              { icon: Gift, titleKey: 'why.item6.title', descKey: 'why.item6.desc' },
            ]?.map((item: any, i: number) => {
              const Icon = item?.icon ?? Heart
              return (
                <StaggerItem key={i}>
                  <HoverLift>
                    <div className="p-8 rounded-xl bg-card shadow-sm hover:shadow-md transition-all h-full">
                      <div className="w-12 h-12 rounded-lg bg-plum-100 flex items-center justify-center mb-4">
                        <Icon className="w-6 h-6 text-plum-700" />
                      </div>
                      <h3 className="font-display text-xl font-semibold mb-2">{t(item?.titleKey ?? '')}</h3>
                      <p className="text-muted-foreground leading-relaxed">{t(item?.descKey ?? '')}</p>
                    </div>
                  </HoverLift>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* FEATURED SERVICES */}
      <section className="py-20 sm:py-28 bg-muted/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-4">
                <Sparkles className="w-4 h-4" />
                {t('services.badge')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                {t('services.title1')} <span className="text-plum-700">{t('services.title2')}</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
                {t('services.subtitle')}
              </p>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices?.map((service: any, i: number) => (
              <StaggerItem key={service?.slug ?? i}>
                <HoverLift>
                  <Link href={`/servicios/${service?.slug ?? ''}`} className="block group">
                    <div className="rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-lg transition-all">
                      <div className="relative aspect-[3/2] bg-muted">
                        <Image
                          src={service?.image ?? '/images/02_masaje_relajante.jpg'}
                          alt={service?.name ?? 'Servicio de masaje'}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        <div className="absolute bottom-4 left-4">
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-plum-700 text-xs font-semibold">
                            <Clock className="w-3 h-3" />
                            {service?.duration ?? ''}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-plum-700 transition-colors">
                          {service?.name ?? ''}
                        </h3>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {service?.shortDesc ?? ''}
                        </p>
                        <span className="inline-flex items-center gap-1 text-plum-700 text-sm font-medium">
                          {t('services.consult')} <ChevronRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn className="text-center mt-12">
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 px-8 py-3 bg-plum-700 hover:bg-plum-800 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg"
            >
              {t('services.viewAll')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* PROMO BONO */}
      <section className="py-20 sm:py-28 relative">
        <div className="absolute inset-0">
          <Image
            src="/images/12_galeria_spa_1.jpg"
            alt="Ambiente de spa con velas y flores"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mx-auto text-center text-white">
            <FadeIn>
              <Gift className="w-12 h-12 text-plum-400 mx-auto mb-6" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                {t('bono.title1')} <span className="text-plum-400">{t('bono.title2')}</span>
              </h2>
              <p className="text-lg sm:text-xl text-white/80 mb-4 leading-relaxed">
                {t('bono.subtitle')}
              </p>
              <p className="text-white/60 mb-2 font-semibold">
                {t('bono.gift')}
              </p>
              <p className="text-white/50 mb-8">
                {t('bono.giftDesc')}
              </p>
              <a
                href="https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20interesa%20el%20bono%205%2B1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-plum-600 hover:bg-plum-700 text-white rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                {t('bono.cta')}
              </a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS PREVIEW */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-4">
                <Star className="w-4 h-4" />
                {t('test.badge')}
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                {t('test.title1')} <span className="text-plum-700">{t('test.title2')}</span>
              </h2>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials?.slice(0, 3)?.map((testimonial: any, i: number) => (
              <StaggerItem key={i}>
                <HoverLift>
                  <div className="p-8 rounded-xl bg-card shadow-sm hover:shadow-md transition-all h-full flex flex-col">
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial?.rating ?? 5 })?.map((_: any, j: number) => (
                        <Star key={j} className="w-5 h-5 text-plum-400 fill-plum-400" />
                      ))}
                    </div>
                    <p className="text-foreground/80 leading-relaxed italic flex-1 mb-6">
                      &ldquo;{testimonial?.text ?? ''}&rdquo;
                    </p>
                    <p className="font-display font-semibold text-plum-700">— {testimonial?.name ?? ''}</p>
                  </div>
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
          <FadeIn className="text-center mt-12">
            <Link
              href="/testimonios"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-plum-700 text-plum-700 hover:bg-plum-700 hover:text-white rounded-full font-semibold transition-all"
            >
              {t('testimonials.badge')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-plum-700 via-plum-600 to-plum-800 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-6">
              {t('cta.title')}
            </h2>
            <p className="text-lg sm:text-xl text-plum-100 max-w-2xl mx-auto mb-10">
              {t('cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/34602719976"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-plum-700 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                {t('cta.button')}
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-full text-lg font-medium transition-all"
              >
                {t('faq.contactForm')}
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
