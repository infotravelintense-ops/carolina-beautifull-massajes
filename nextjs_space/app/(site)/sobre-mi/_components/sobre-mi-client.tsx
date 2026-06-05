'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FadeIn, SlideIn, Stagger, StaggerItem } from '@/components/ui/animate'
import { CounterAnimation } from '@/components/counter-animation'
import {
  Heart, Award, Star, Sparkles, ArrowRight, Phone,
  GraduationCap, Shield, Leaf, Users, Clock, MapPin
} from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

export function SobreMiClient() {
  const { t } = useTranslation()
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/14_sobre_mi_background.jpg"
            alt="Preparación profesional de masaje con toallas y aceites"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <Heart className="w-4 h-4 text-plum-400" />
              {t('about.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {t('about.title1')} <span className="text-plum-400">{t('about.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Masoterapeuta Profesional, Terapeuta en Reiki y Especialista en Estética Integral y Bienestar.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <SlideIn from="left">
              <div className="relative">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
                  <Image
                    src="https://beautifulmassages.es/wp-content/uploads/2025/11/FotoPerfilNueva.jpeg"
                    alt="Carolina Martínez, masoterapeuta profesional de Beautiful Massages"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-plum-700 text-white p-6 rounded-2xl shadow-lg">
                  <div className="text-3xl font-display font-bold">+10</div>
                  <div className="text-plum-100 text-sm">Años de experiencia</div>
                </div>
              </div>
            </SlideIn>
            <SlideIn from="right">
              <div>
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  Mi Historia
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
                  Hola, soy <span className="text-plum-700">Carolina Martínez</span>
                </h2>
                <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
                  <p>
                    Tras recorrer un largo camino en el mundo de las terapias manuales, colaborando en diversos <strong className="text-foreground">centros especializados y hoteles</strong>, aprendí que cada persona, cada cuerpo y cada historia son únicos.
                  </p>
                  <p>
                    Por eso, cuando decidí emprender mi propio camino creando <strong className="text-foreground">Beautiful Massages</strong>, lo hice con una intención clara: ofrecer la idea de mi talento y ayudar a los demás. Trabajo desde la <strong className="text-foreground">ética, la honestidad y la autenticidad</strong>.
                  </p>
                  <p>
                    Mi energía está diseñada para crear desde la calma, desde el tacto consciente, poniéndome al servicio de tu bienestar. Ayudo a calmar el sistema nervioso, proporciono una experiencia de spa en la privacidad de tu hogar — experiencias que van más allá de un simple masaje.
                  </p>
                  <p>
                    Proporciono calma, bienestar y una sensación de relajación real. Un acto de <strong className="text-foreground">cuidado personal, prevención, recuperación y salud</strong>.
                  </p>
                </div>
                <div className="mt-8">
                  <a
                    href="https://wa.me/34602719976?text=Hola%20Carolina%2C%20me%20gustar%C3%ADa%20conocer%20m%C3%A1s%20sobre%20tus%20servicios"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-plum-700 hover:bg-plum-800 text-white rounded-full font-semibold transition-all shadow-md hover:shadow-lg"
                  >
                    <Phone className="w-5 h-5" />
                    Contactar con Carolina
                  </a>
                </div>
              </div>
            </SlideIn>
          </div>
        </div>
      </section>

      {/* QUALIFICATIONS */}
      <section className="py-20 sm:py-28 bg-muted/50">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-plum-100 text-plum-700 text-sm font-medium mb-4">
                <GraduationCap className="w-4 h-4" />
                Formación y Valores
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-4">
                Profesionalidad y <span className="text-plum-700">dedicación</span>
              </h2>
            </div>
          </FadeIn>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: GraduationCap, title: 'Más de 10 Años de Experiencia', desc: 'Trayectoria en centros especializados y hoteles que avala mi formación y profesionalismo.' },
              { icon: Sparkles, title: 'Terapeuta en Reiki', desc: 'Certificada en Reiki para canalizar la energía universal y promover la sanación natural.' },
              { icon: Award, title: '13 Servicios Especializados', desc: 'Amplia carta de masajes y terapias adaptadas a las necesidades de cada persona.' },
              { icon: Heart, title: 'Ética y Autenticidad', desc: 'Trabajo desde la ética, la honestidad y la autenticidad. Tu bienestar es mi vocación.' },
              { icon: Leaf, title: 'Tacto Consciente', desc: 'Mi energía está diseñada para crear desde la calma, desde el tacto consciente al servicio.' },
              { icon: Shield, title: 'Confianza y Cercanía', desc: 'Estilo cercano y humano combinado con profesionalidad premium. Tu espacio seguro.' },
            ]?.map((item: any, i: number) => {
              const Icon = item?.icon ?? Heart
              return (
                <StaggerItem key={i}>
                  <div className="p-8 rounded-xl bg-card shadow-sm h-full">
                    <div className="w-12 h-12 rounded-lg bg-plum-100 flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-plum-700" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{item?.title ?? ''}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item?.desc ?? ''}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* PHILOSOPHY */}
      <section className="py-20 sm:py-28 relative">
        <div className="absolute inset-0">
          <Image
            src="/images/13_galeria_spa_2.jpg"
            alt="Elementos zen: bambú, piedras, lotus"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/75" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="max-w-3xl mx-auto text-center text-white">
              <Leaf className="w-12 h-12 text-plum-400 mx-auto mb-6" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-8">
                Mi Filosofía
              </h2>
              <blockquote className="text-xl sm:text-2xl text-white/90 leading-relaxed italic mb-8">
                &ldquo;Creo en el poder sanador del tacto consciente. Cada persona que llega a mis manos merece un espacio de paz, respeto y cuidado absoluto. Mi misión es crear ese momento de conexión donde el cuerpo pueda soltar, la mente descansar y el alma respirar.&rdquo;
              </blockquote>
              <p className="text-plum-400 font-display text-lg font-semibold">— Carolina Martínez</p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-plum-700 via-plum-600 to-plum-800 text-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-6">
              ¿Quieres conocerme en persona?
            </h2>
            <p className="text-lg text-plum-100 max-w-2xl mx-auto mb-10">
              Reserva tu primera sesión y descubre el cuidado que mereces.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://wa.me/34602719976"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-plum-700 rounded-full text-lg font-bold transition-all shadow-lg hover:shadow-xl hover:scale-105"
              >
                <Phone className="w-5 h-5" />
                Reservar Sesión
              </a>
              <Link
                href="/servicios"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/30 text-white rounded-full text-lg font-medium transition-all"
              >
                Ver Servicios <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
