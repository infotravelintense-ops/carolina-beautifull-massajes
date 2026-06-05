'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FadeIn, Stagger, StaggerItem, HoverLift } from '@/components/ui/animate'
import { services, serviceCategories } from '@/lib/services-data'
import {
  Sparkles, Clock, ChevronRight, Phone, Gift, ArrowRight,
  Star, Heart, Dumbbell, Flame, Euro
} from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

const categoryIcons: Record<string, any> = {
  Sparkles, Dumbbell, Heart, Flame,
}

export function ServiciosClient() {
  const { t } = useTranslation()
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/01_hero_background.jpg"
            alt="Ambiente profesional de masajes y bienestar"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <Sparkles className="w-4 h-4 text-plum-400" />
              {t('servicesPage.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {t('servicesPage.title1')} <span className="text-plum-400">{t('servicesPage.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {t('servicesPage.subtitle')}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SERVICES BY CATEGORY */}
      {serviceCategories?.map((cat: any, catIdx: number) => {
        const catServices = services?.filter((s: any) => s?.category === cat?.id) ?? []
        if (!catServices.length) return null
        const CatIcon = categoryIcons[cat?.icon] ?? Sparkles
        return (
          <section key={cat?.id} className={`py-20 sm:py-24 ${catIdx % 2 === 0 ? 'bg-background' : 'bg-muted/30'}`}>
            <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
              <FadeIn>
                <div className="text-center mb-14">
                  <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-plum-100 text-plum-800 text-sm font-medium mb-4">
                    <CatIcon className="w-4 h-4" />
                    {cat?.name}
                  </span>
                </div>
              </FadeIn>
              <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {catServices.map((service: any, i: number) => (
                  <StaggerItem key={service?.slug ?? i}>
                    <HoverLift>
                      <div className="rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-lg transition-all h-full flex flex-col group border border-neutral-100">
                        <Link href={`/servicios/${service?.slug ?? ''}`} className="block">
                          <div className="relative aspect-[3/2] bg-muted">
                            <Image
                              src={service?.image ?? '/images/02_masaje_relajante.jpg'}
                              alt={service?.name ?? 'Servicio de masaje'}
                              fill
                              className="object-cover group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                            {service?.isSupplementary && (
                              <div className="absolute top-3 right-3">
                                <span className="px-2 py-1 rounded-full bg-plum-700 text-white text-xs font-semibold">
                                  Suplementario
                                </span>
                              </div>
                            )}
                            <div className="absolute bottom-4 left-4 flex gap-2">
                              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/90 text-plum-800 text-xs font-semibold">
                                <Clock className="w-3 h-3" />
                                {service?.duration ?? ''}
                              </span>
                            </div>
                          </div>
                        </Link>
                        <div className="p-6 flex flex-col flex-1">
                          <Link href={`/servicios/${service?.slug ?? ''}`}>
                            <h3 className="font-display text-lg font-semibold mb-2 group-hover:text-plum-700 transition-colors">
                              {service?.name ?? ''}
                            </h3>
                          </Link>
                          <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                            {service?.shortDesc ?? ''}
                          </p>
                          {/* Prices */}
                          <div className="flex flex-wrap gap-2 mb-4">
                            {service?.prices?.map((p: any, pi: number) => (
                              <span key={pi} className="inline-flex items-center gap-1 px-3 py-1.5 bg-plum-50 text-plum-800 rounded-lg text-sm font-semibold">
                                {p?.duration}: {p?.price}€
                              </span>
                            ))}
                          </div>
                          <div className="flex items-center justify-between">
                            <Link href={`/servicios/${service?.slug ?? ''}`} className="inline-flex items-center gap-1 text-plum-700 text-sm font-medium hover:text-plum-800 transition-colors">
                              Ver detalles <ChevronRight className="w-4 h-4" />
                            </Link>
                            <a
                              href={`https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20interesa%20el%20servicio%20de%20${encodeURIComponent(service?.name ?? '')}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-3 py-1.5 bg-plum-700 hover:bg-plum-800 text-white text-xs font-semibold rounded-full transition-all"
                            >
                              <Phone className="w-3 h-3" />
                              {t('services.consult')}
                            </a>
                          </div>
                        </div>
                      </div>
                    </HoverLift>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </section>
        )
      })}

      {/* PROMOS */}
      <section className="py-20 sm:py-28 bg-plum-800 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-plum-200 text-sm font-medium mb-4">
                <Gift className="w-4 h-4" />
                Bonos y Promociones
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
                Invierte en tu <span className="text-plum-300">bienestar</span>
              </h2>
              <p className="text-plum-200 mt-4 max-w-xl mx-auto">Sesiones 1 a 1 y venta de bonos para que cuides de ti de forma continuada.</p>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <StaggerItem>
              <HoverLift>
                <div className="p-8 rounded-xl bg-white text-neutral-900 shadow-lg h-full">
                  <Star className="w-10 h-10 mb-4 text-plum-700" />
                  <h3 className="font-display text-xl font-semibold mb-3">Bono 5+1</h3>
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    Por la compra de 5 sesiones, te regalamos 1 sesión extra. La mejor inversión en tu bienestar continuado.
                  </p>
                  <a
                    href="https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20interesa%20el%20Bono%205%2B1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-plum-700 text-white hover:bg-plum-800 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    Reserva tu sesión
                  </a>
                </div>
              </HoverLift>
            </StaggerItem>
            <StaggerItem>
              <HoverLift>
                <div className="p-8 rounded-xl bg-white text-neutral-900 shadow-lg h-full">
                  <Gift className="w-10 h-10 mb-4 text-plum-700" />
                  <h3 className="font-display text-xl font-semibold mb-3">Tarjeta Regalo</h3>
                  <p className="text-neutral-600 leading-relaxed mb-6">
                    Regala una experiencia única de relajación y bienestar. El detalle perfecto para quien más quieres.
                  </p>
                  <a
                    href="https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20interesa%20la%20Tarjeta%20Regalo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm bg-plum-700 text-white hover:bg-plum-800 transition-all"
                  >
                    <Phone className="w-4 h-4" />
                    {t('services.consult')}
                  </a>
                </div>
              </HoverLift>
            </StaggerItem>
          </Stagger>
        </div>
      </section>
    </div>
  )
}
