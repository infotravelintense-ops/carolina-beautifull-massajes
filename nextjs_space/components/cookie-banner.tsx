'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Cookie, X } from 'lucide-react'
import { useTranslation } from '@/lib/language-context'

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent')
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500)
      return () => clearTimeout(timer)
    }
  }, [])

  const handleAccept = () => {
    localStorage.setItem('cookie_consent', 'accepted')
    setIsVisible(false)
  }

  const handleReject = () => {
    localStorage.setItem('cookie_consent', 'rejected')
    setIsVisible(false)
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          className="fixed bottom-0 left-0 right-0 z-[60] p-4 sm:p-6"
        >
          <div className="max-w-[900px] mx-auto bg-white rounded-2xl shadow-2xl border border-neutral-200 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="hidden sm:flex w-12 h-12 rounded-full bg-plum-100 items-center justify-center flex-shrink-0">
                <Cookie className="w-6 h-6 text-plum-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-display text-lg font-semibold text-neutral-900 mb-1">Cookies</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">
                  {t('cookie.text')}{' '}
                  <Link href="/politica-cookies" className="text-plum-600 underline hover:text-plum-700">
                    {t('cookie.more')}
                  </Link>
                </p>
                <div className="flex flex-wrap gap-3 mt-4">
                  <button
                    onClick={handleAccept}
                    className="px-6 py-2.5 bg-plum-600 text-white rounded-full text-sm font-semibold hover:bg-plum-700 transition-colors shadow-md hover:shadow-lg"
                  >
                    {t('cookie.accept')}
                  </button>
                  <button
                    onClick={handleReject}
                    className="px-6 py-2.5 bg-neutral-100 text-neutral-700 rounded-full text-sm font-semibold hover:bg-neutral-200 transition-colors"
                  >
                    {t('cookie.reject')}
                  </button>
                </div>
              </div>
              <button
                onClick={handleReject}
                className="text-neutral-400 hover:text-neutral-600 transition-colors flex-shrink-0"
                aria-label="Close cookie banner"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
