'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { FadeIn, Stagger, StaggerItem } from '@/components/ui/animate'
import { Camera, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

const galleryImages = [
  { src: '/images/02_masaje_relajante.jpg', alt: 'Masaje relajante con aceites esenciales', category: 'Masajes' },
  { src: '/images/14_sobre_mi_background.jpg', alt: 'Preparación profesional de masaje', category: 'Ambiente' },
  { src: '/images/03_masaje_deportivo.jpg', alt: 'Masaje deportivo profesional', category: 'Masajes' },
  { src: '/images/12_galeria_spa_1.jpg', alt: 'Velas, flores y pétalos de rosa', category: 'Ambiente' },
  { src: '/images/04_masaje_descontracturante.jpg', alt: 'Masaje descontracturante de espalda', category: 'Masajes' },
  { src: '/images/06_reflexologia_podal.jpg', alt: 'Reflexología podal - puntos de presión', category: 'Terapias' },
  { src: '/images/01_hero_background.jpg', alt: 'Ambiente cálido de spa y bienestar', category: 'Ambiente' },
  { src: '/images/07_masaje_craneo_facial.jpg', alt: 'Masaje cráneo facial relajante', category: 'Masajes' },
  { src: '/images/08_drenaje_linfatico.jpg', alt: 'Técnica de drenaje linfático', category: 'Terapias' },
  { src: '/images/09_masaje_holistico.jpg', alt: 'Masaje holístico con aromaterapia', category: 'Terapias' },
  { src: '/images/10_exfoliante_corporal.jpg', alt: 'Exfoliante corporal con productos naturales', category: 'Tratamientos' },
  { src: '/images/11_reiki.jpg', alt: 'Sesión de Reiki - energía sanadora', category: 'Terapias' },
]

const categories = ['Todas', 'Masajes', 'Terapias', 'Ambiente', 'Tratamientos']

export function GaleriaClient() {
  const { t } = useTranslation()
  const [selectedCategory, setSelectedCategory] = useState('Todas')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = selectedCategory === 'Todas'
    ? galleryImages
    : galleryImages?.filter((img: any) => img?.category === selectedCategory) ?? []

  const openLightbox = (index: number) => setLightboxIndex(index)
  const closeLightbox = () => setLightboxIndex(null)
  const goNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % (filtered?.length ?? 1))
    }
  }
  const goPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + (filtered?.length ?? 1)) % (filtered?.length ?? 1))
    }
  }

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/13_galeria_spa_2.jpg"
            alt="Elementos zen: bambú, piedras, lotus"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <Camera className="w-4 h-4 text-plum-400" />
              {t('gallery.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {t('gallery.title1')} <span className="text-plum-400">{t('gallery.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Descubre el ambiente, las técnicas y la esencia de Beautiful Massages.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          {/* Category filters */}
          <FadeIn className="flex flex-wrap justify-center gap-3 mb-12">
            {categories?.map((cat: string) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-plum-700 text-white shadow-md'
                    : 'bg-muted text-muted-foreground hover:bg-plum-100 hover:text-plum-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </FadeIn>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered?.map((img: any, i: number) => (
              <FadeIn key={`${img?.src ?? ''}-${i}`} delay={i * 0.05}>
                <button
                  onClick={() => openLightbox(i)}
                  className="block w-full group cursor-pointer rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="relative aspect-[3/2] bg-muted">
                    <Image
                      src={img?.src ?? '/images/01_hero_background.jpg'}
                      alt={img?.alt ?? 'Imagen de galería'}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                      <Camera className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <span className="px-2 py-1 rounded-md bg-black/50 text-white text-xs font-medium backdrop-blur-sm">
                        {img?.category ?? ''}
                      </span>
                    </div>
                  </div>
                </button>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* LIGHTBOX */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center"
            onClick={closeLightbox}
          >
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 p-2 text-white/70 hover:text-white transition-colors z-10"
              aria-label="Cerrar"
            >
              <X className="w-8 h-8" />
            </button>
            <button
              onClick={(e: any) => { e?.stopPropagation?.(); goPrev(); }}
              className="absolute left-4 sm:left-8 p-2 text-white/70 hover:text-white transition-colors z-10"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-10 h-10" />
            </button>
            <button
              onClick={(e: any) => { e?.stopPropagation?.(); goNext(); }}
              className="absolute right-4 sm:right-8 p-2 text-white/70 hover:text-white transition-colors z-10"
              aria-label="Siguiente"
            >
              <ChevronRight className="w-10 h-10" />
            </button>
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-[90vw] h-[80vh] max-w-5xl"
              onClick={(e: any) => e?.stopPropagation?.()}
            >
              <Image
                src={filtered?.[lightboxIndex]?.src ?? '/images/01_hero_background.jpg'}
                alt={filtered?.[lightboxIndex]?.alt ?? 'Imagen'}
                fill
                className="object-contain"
              />
            </motion.div>
            <div className="absolute bottom-6 text-center text-white/70 text-sm">
              {(lightboxIndex ?? 0) + 1} / {filtered?.length ?? 0}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
