'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FadeIn, SlideIn, Stagger, StaggerItem } from '@/components/ui/animate'
import { services, type ServiceData } from '@/lib/services-data'
import {
  ArrowLeft, ArrowRight, Phone, Clock, CheckCircle2,
  Sparkles, ChevronRight
} from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

export function ServiceDetailClient({ service }: { service: ServiceData }) {
  const { t } = useTranslation()
  const currentIndex = services?.findIndex((s: any) => s?.slug === service?.slug) ?? 0
  const prevService = services?.[currentIndex - 1]
  const nextService = services?.[currentIndex + 1]
  const relatedServices = services?.filter((s: any) => s?.slug !== service?.slug)?.slice(0, 3) ?? []

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src={service?.image ?? '/images/02_masaje_relajante.jpg'}
            alt={service?.name ?? 'Servicio de masaje'}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-white">
          <FadeIn>
            <Link
              href="/servicios"
              className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Volver a Servicios
            </Link>
            <div className="flex flex-wrap gap-3 mb-6">
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm">
                <Clock className="w-4 h-4 text-plum-400" />
                {service?.duration ?? ''}
              </span>
              {service?.prices?.map((p: any, i: number) => (
                <span key={i} className="inline-flex items-center gap-1 px-4 py-1 rounded-full bg-plum-600/80 backdrop-blur-sm border border-plum-400/30 text-sm font-semibold">
                  {p?.duration}: {p?.price}€
                </span>
              ))}
              {service?.isSupplementary && (
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-medium">
                  Servicio suplementario
                </span>
              )}
            </div>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {service?.name ?? ''}
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-3xl leading-relaxed">
              {service?.longDesc ?? ''}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideIn from="left">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  Beneficios
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-8">
                  ¿Qué beneficios <span className="text-plum-700">obtienes</span>?
                </h2>
                <div className="space-y-4">
                  {service?.benefits?.map((benefit: string, i: number) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                      <CheckCircle2 className="w-5 h-5 text-plum-700 mt-0.5 shrink-0" />
                      <span className="text-foreground/80 leading-relaxed">{benefit ?? ''}</span>
                    </div>
                  )) ?? []}
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right">
              <div className="grid grid-cols-2 gap-4">
                {service?.benefits?.slice(0, 4)?.map((b: string, idx: number) => (
                  <div key={idx} className="p-6 rounded-xl bg-plum-50 flex flex-col items-center text-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-plum-100 flex items-center justify-center">
                      <CheckCircle2 className="w-5 h-5 text-plum-700" />
                    </div>
                    <span className="text-sm font-medium text-foreground/80">{b ?? ''}</span>
                  </div>
                )) ?? []}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-plum-700 via-plum-600 to-plum-700 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold mb-4">
              ¿Te gustaría probar {service?.name ?? 'este servicio'}?
            </h2>
            <p className="text-plum-100 mb-8 max-w-xl mx-auto">
              Reserva tu sesión directamente con Carolina.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={`https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20gustar%C3%ADa%20reservar%20una%20sesi%C3%B3n%20de%20${encodeURIComponent(service?.name ?? '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-plum-700 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Consultar por WhatsApp
              </a>
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-full text-lg font-medium transition-all"
              >
                Formulario de Contacto
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* NAVIGATION */}
      <section className="py-12 bg-muted/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between">
            {prevService ? (
              <Link href={`/servicios/${prevService?.slug ?? ''}`} className="group flex items-center gap-2 text-muted-foreground hover:text-plum-700 transition-colors">
                <ArrowLeft className="w-5 h-5" />
                <span className="text-sm font-medium hidden sm:inline">{prevService?.name ?? ''}</span>
              </Link>
            ) : <div />}
            {nextService ? (
              <Link href={`/servicios/${nextService?.slug ?? ''}`} className="group flex items-center gap-2 text-muted-foreground hover:text-plum-700 transition-colors">
                <span className="text-sm font-medium hidden sm:inline">{nextService?.name ?? ''}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            ) : <div />}
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-center mb-12">
              Otros servicios que te pueden <span className="text-plum-700">interesar</span>
            </h2>
          </FadeIn>
          <Stagger className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedServices?.map((s: any, i: number) => (
              <StaggerItem key={s?.slug ?? i}>
                <Link href={`/servicios/${s?.slug ?? ''}`} className="block group">
                  <div className="rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-lg transition-all">
                    <div className="relative aspect-[3/2] bg-muted">
                      <Image
                        src={s?.image ?? '/images/02_masaje_relajante.jpg'}
                        alt={s?.name ?? 'Servicio'}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="font-display font-semibold group-hover:text-plum-700 transition-colors">{s?.name ?? ''}</h3>
                      <span className="inline-flex items-center gap-1 text-plum-700 text-sm font-medium mt-2">
                        Ver más <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  )
}
