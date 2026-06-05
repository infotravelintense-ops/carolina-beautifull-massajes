'use client'

import Link from 'next/link'
import { Heart } from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

export function SiteFooter() {
  const { t } = useTranslation()

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="font-display text-2xl font-bold mb-4">
              <span className="text-plum-400">Beautiful</span> Massages
            </h3>
            <p className="text-white/60 leading-relaxed">
              {t('hero.subtitle')}
            </p>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-plum-400">{t('footer.nav')}</h4>
            <div className="flex flex-col gap-2">
              <Link href="/servicios" className="text-white/60 hover:text-white transition-colors">{t('nav.servicios')}</Link>
              <Link href="/sobre-mi" className="text-white/60 hover:text-white transition-colors">{t('nav.sobreMi')}</Link>
              <Link href="/zonas" className="text-white/60 hover:text-white transition-colors">{t('footer.zonas')}</Link>
              <Link href="/preguntas-frecuentes" className="text-white/60 hover:text-white transition-colors">{t('nav.faq')}</Link>
              <Link href="/contacto" className="text-white/60 hover:text-white transition-colors">{t('nav.contacto')}</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-plum-400">{t('footer.contact')}</h4>
            <div className="flex flex-col gap-2 text-white/60">
              <a href="tel:+34602719976" className="hover:text-white transition-colors">+34 602 719 976</a>
              <a href="https://wa.me/34602719976" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
              <a href="https://www.instagram.com/krol_beautifulmassages" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">@krol_beautifulmassages</a>
            </div>
          </div>
          <div>
            <h4 className="font-display text-lg font-semibold mb-4 text-plum-400">{t('footer.legal')}</h4>
            <div className="flex flex-col gap-2">
              <Link href="/aviso-legal" className="text-white/60 hover:text-white transition-colors">Aviso Legal</Link>
              <Link href="/politica-privacidad" className="text-white/60 hover:text-white transition-colors">Política de Privacidad</Link>
              <Link href="/politica-cookies" className="text-white/60 hover:text-white transition-colors">Política de Cookies</Link>
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-sm">
            © 2026 Beautiful Massages. {t('footer.rights')}
          </p>
          <p className="text-white/40 text-sm flex items-center gap-1">
            Hecho con <Heart className="w-3 h-3 text-red-400 fill-red-400" /> en Costa del Sol
          </p>
        </div>
      </div>
    </footer>
  )
}
