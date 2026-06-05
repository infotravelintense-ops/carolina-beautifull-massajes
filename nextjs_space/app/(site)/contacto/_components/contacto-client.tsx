'use client'

import { useState } from 'react'
import Image from 'next/image'
import { FadeIn, SlideIn } from '@/components/ui/animate'
import { toast } from 'sonner'
import {
  Phone, MessageCircle, Instagram, MapPin, Clock,
  Send, Mail, User, FileText, Sparkles
} from 'lucide-react'
import { services } from '@/lib/services-data'
import { useTranslation } from '@/lib/language-context'

export function ContactoClient() {
  const { t } = useTranslation()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  })
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e?.preventDefault?.()
    if (!formData?.name || !formData?.email || !formData?.message) {
      toast.error('Por favor, completa los campos obligatorios.')
      return
    }
    setLoading(true)
    try {
      const res = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const data = await res?.json?.() ?? {}
      if (data?.success) {
        toast.success('¡Mensaje enviado correctamente! Carolina te responderá pronto.')
        setSent(true)
        setFormData({ name: '', email: '', phone: '', service: '', message: '' })
      } else {
        toast.error('Error al enviar. Por favor, inténtalo de nuevo.')
      }
    } catch (err: any) {
      console.error('Contact form error:', err)
      toast.error('Error de conexión. Por favor, inténtalo de nuevo.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div className="absolute inset-0">
          <Image
            src="/images/14_sobre_mi_background.jpg"
            alt="Ambiente profesional de masajes"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
        <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 text-center text-white">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm mb-6">
              <Mail className="w-4 h-4 text-plum-400" />
              {t('contact.badge')}
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6">
              {t('contact.title1')} <span className="text-plum-400">{t('contact.title2')}</span>
            </h1>
            <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              {t('contact.subtitle')}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* CONTACT INFO */}
            <SlideIn from="left" className="lg:col-span-2">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-8">
                  Datos de <span className="text-plum-700">contacto</span>
                </h2>
                <div className="space-y-6">
                  <a
                    href="https://wa.me/34602719976"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-plum-700 transition-colors">WhatsApp</h3>
                      <p className="text-muted-foreground text-sm">+34 602 719 976</p>
                      <p className="text-plum-700 text-xs font-medium mt-1">Respuesta rápida →</p>
                    </div>
                  </a>
                  <a
                    href="tel:+34602719976"
                    className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center shrink-0">
                      <Phone className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-plum-700 transition-colors">Teléfono</h3>
                      <p className="text-muted-foreground text-sm">+34 602 719 976</p>
                      <p className="text-plum-700 text-xs font-medium mt-1">Llámanos →</p>
                    </div>
                  </a>
                  <a
                    href="https://www.instagram.com/krol_beautifulmassages"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-pink-100 flex items-center justify-center shrink-0">
                      <Instagram className="w-6 h-6 text-pink-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-plum-700 transition-colors">Instagram</h3>
                      <p className="text-muted-foreground text-sm">@krol_beautifulmassages</p>
                      <p className="text-plum-700 text-xs font-medium mt-1">Síguenos →</p>
                    </div>
                  </a>
                  <a
                    href="mailto:carolina@beautifulmassages.es"
                    className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm hover:shadow-md transition-all group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-plum-100 flex items-center justify-center shrink-0">
                      <Mail className="w-6 h-6 text-plum-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-plum-700 transition-colors">Email</h3>
                      <p className="text-muted-foreground text-sm">carolina@beautifulmassages.es</p>
                      <p className="text-plum-700 text-xs font-medium mt-1">Escríbenos →</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm">
                    <div className="w-12 h-12 rounded-lg bg-plum-100 flex items-center justify-center shrink-0">
                      <MapPin className="w-6 h-6 text-plum-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Zona de Servicio</h3>
                      <p className="text-muted-foreground text-sm">Málaga, Torremolinos, Benalmádena, Fuengirola, Mijas, Marbella</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-card shadow-sm">
                    <div className="w-12 h-12 rounded-lg bg-plum-100 flex items-center justify-center shrink-0">
                      <Clock className="w-6 h-6 text-plum-700" />
                    </div>
                    <div>
                      <h3 className="font-semibold">Horario</h3>
                      <p className="text-muted-foreground text-sm">Lunes a Sábado: Horario flexible</p>
                      <p className="text-muted-foreground text-sm">Adaptado a tus necesidades</p>
                    </div>
                  </div>
                </div>
              </div>
            </SlideIn>

            {/* FORM */}
            <SlideIn from="right" className="lg:col-span-3">
              <div className="p-8 sm:p-10 rounded-2xl bg-card shadow-md">
                <h2 className="font-display text-2xl font-bold tracking-tight mb-2">
                  Envíanos un <span className="text-plum-700">mensaje</span>
                </h2>
                <p className="text-muted-foreground mb-8">
                  Completa el formulario y te responderemos lo antes posible.
                </p>
                {sent ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-display text-xl font-semibold mb-2">{t('contact.success')}</h3>
                    <p className="text-muted-foreground mb-6">{t('contact.successDesc')}</p>
                    <button
                      onClick={() => setSent(false)}
                      className="inline-flex items-center gap-2 px-6 py-3 bg-plum-700 text-white rounded-full font-semibold hover:bg-plum-800 transition-all"
                    >
                      {t('contact.sendAnother')}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('contact.name')} *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type="text"
                            value={formData?.name ?? ''}
                            onChange={(e: any) => setFormData({ ...(formData ?? {}), name: e?.target?.value ?? '' })}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-plum-700/20 focus:border-plum-700 transition-all outline-none"
                            placeholder="Tu nombre"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Email *</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type="email"
                            value={formData?.email ?? ''}
                            onChange={(e: any) => setFormData({ ...(formData ?? {}), email: e?.target?.value ?? '' })}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-plum-700/20 focus:border-plum-700 transition-all outline-none"
                            placeholder="tu@email.com"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('contact.phone')}</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <input
                            type="tel"
                            value={formData?.phone ?? ''}
                            onChange={(e: any) => setFormData({ ...(formData ?? {}), phone: e?.target?.value ?? '' })}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-plum-700/20 focus:border-plum-700 transition-all outline-none"
                            placeholder="+34 600 000 000"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">{t('contact.service')}</label>
                        <div className="relative">
                          <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                          <select
                            value={formData?.service ?? ''}
                            onChange={(e: any) => setFormData({ ...(formData ?? {}), service: e?.target?.value ?? '' })}
                            className="w-full pl-10 pr-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-plum-700/20 focus:border-plum-700 transition-all outline-none appearance-none"
                          >
                            <option value="">{t('contact.selectService')}</option>
                            {services?.map((s: any) => (
                              <option key={s?.slug ?? ''} value={s?.name ?? ''}>{s?.name ?? ''}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">{t('contact.message')} *</label>
                      <textarea
                        value={formData?.message ?? ''}
                        onChange={(e: any) => setFormData({ ...(formData ?? {}), message: e?.target?.value ?? '' })}
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-plum-700/20 focus:border-plum-700 transition-all outline-none resize-none"
                        placeholder="Cuéntanos cómo podemos ayudarte..."
                        required
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Tu información se usa únicamente para responder a tu consulta y no se comparte con terceros.
                    </p>
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-plum-700 hover:bg-plum-800 disabled:opacity-50 text-white rounded-lg text-lg font-semibold transition-all shadow-md hover:shadow-lg"
                    >
                      {loading ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          {t('contact.sending')}
                        </span>
                      ) : (
                        <>
                          <Send className="w-5 h-5" />
                          {t('contact.submit')}
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </SlideIn>
          </div>
        </div>
      </section>
    </div>
  )
}
