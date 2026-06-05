'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/lib/language-context'

const navLinks = [
  { href: '/', labelKey: 'nav.inicio' },
  { href: '/sobre-mi', labelKey: 'nav.sobreMi' },
  { href: '/servicios', labelKey: 'nav.servicios' },
  { href: '/testimonios', labelKey: 'nav.testimonios' },
  { href: '/galeria', labelKey: 'nav.galeria' },
  { href: '/zonas', labelKey: 'nav.zonas' },
  { href: '/preguntas-frecuentes', labelKey: 'nav.faq' },
  { href: '/contacto', labelKey: 'nav.contacto' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const { lang, setLang, t } = useTranslation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-white/90 dark:bg-neutral-900/90 backdrop-blur-lg shadow-md'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <Link href="/" className="flex items-center gap-2 group">
              <Image
                src="/images/logo_beautifulmassages.jpeg"
                alt="Beautiful Massages - Logo"
                width={56}
                height={56}
                className="rounded-full w-12 h-12 sm:w-14 sm:h-14"
              />
              <span className="font-display text-xl sm:text-2xl font-bold tracking-tight">
                <span className={cn(
                  'transition-colors duration-300',
                  scrolled ? 'text-plum-700' : 'text-white'
                )}>Beautiful</span>
                <span className={cn(
                  'transition-colors duration-300',
                  scrolled ? 'text-foreground' : 'text-white/90'
                )}> Massages</span>
              </span>
            </Link>

            {/* Desktop nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks?.map((link: any) => (
                <Link
                  key={link?.href}
                  href={link?.href ?? '/'}
                  className={cn(
                    'relative px-3 py-2 text-sm font-medium rounded-md transition-all duration-200',
                    pathname === link?.href
                      ? scrolled ? 'text-plum-700' : 'text-white'
                      : scrolled
                        ? 'text-foreground/70 hover:text-plum-700 hover:bg-plum-50'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  )}
                >
                  {t(link?.labelKey)}
                  {pathname === link?.href && (
                    <motion.div
                      layoutId="nav-underline"
                      className={cn(
                        'absolute bottom-0 left-3 right-3 h-0.5 rounded-full',
                        scrolled ? 'bg-plum-700' : 'bg-white'
                      )}
                    />
                  )}
                </Link>
              ))}

              {/* Language toggle */}
              <button
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className={cn(
                  'ml-1 px-2.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border',
                  scrolled
                    ? 'border-plum-200 text-plum-700 hover:bg-plum-50'
                    : 'border-white/30 text-white hover:bg-white/10'
                )}
                aria-label="Change language"
              >
                {lang === 'es' ? 'EN' : 'ES'}
              </button>

              <a
                href="https://wa.me/34602719976"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-2 inline-flex items-center gap-2 px-4 py-2 bg-plum-700 text-white rounded-full text-sm font-semibold hover:bg-plum-800 transition-all shadow-md hover:shadow-lg"
              >
                <Phone className="w-4 h-4" />
                {t('nav.reservar')}
              </a>
            </nav>

            {/* Mobile toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setLang(lang === 'es' ? 'en' : 'es')}
                className={cn(
                  'px-2.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 border',
                  scrolled
                    ? 'border-plum-200 text-plum-700 hover:bg-plum-50'
                    : 'border-white/30 text-white hover:bg-white/10'
                )}
                aria-label="Change language"
              >
                {lang === 'es' ? 'EN' : 'ES'}
              </button>
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className={cn(
                  'p-2 rounded-md transition-colors',
                  scrolled ? 'text-foreground hover:bg-muted' : 'text-white hover:bg-white/10'
                )}
                aria-label="Menú"
              >
                {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 top-16 z-40 bg-white/98 dark:bg-neutral-900/98 backdrop-blur-xl lg:hidden"
          >
            <nav className="flex flex-col p-6 gap-2">
              {navLinks?.map((link: any) => (
                <Link
                  key={link?.href}
                  href={link?.href ?? '/'}
                  className={cn(
                    'px-4 py-3 rounded-lg text-lg font-medium transition-all',
                    pathname === link?.href
                      ? 'bg-plum-50 text-plum-700'
                      : 'text-foreground/70 hover:bg-muted hover:text-foreground'
                  )}
                >
                  {t(link?.labelKey)}
                </Link>
              ))}
              <a
                href="https://wa.me/34602719976"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-plum-700 text-white rounded-full text-lg font-semibold hover:bg-plum-800 transition-all"
              >
                <Phone className="w-5 h-5" />
                {t('hero.cta')}
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
