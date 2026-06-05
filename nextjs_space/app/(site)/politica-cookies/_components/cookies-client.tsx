'use client'

import Link from 'next/link'
import { FadeIn } from '@/components/ui/animate'
import { Cookie, ArrowLeft } from 'lucide-react'

export function CookiesClient() {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-neutral-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-plum-900/30 to-neutral-900/80" />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <Cookie className="w-12 h-12 text-plum-400 mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Política de Cookies</h1>
            <p className="text-white/70 text-lg">Información sobre el uso de cookies en nuestra web</p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6">
          <FadeIn>
            <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12 space-y-8 text-neutral-700 leading-relaxed">
              <p className="text-sm text-neutral-500">Última actualización: Junio 2026</p>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">1. ¿Qué son las Cookies?</h2>
                <p>Las cookies son pequeños archivos de texto que se almacenan en tu dispositivo (ordenador, tablet o móvil) cuando visitas un sitio web. Se utilizan para que la web funcione correctamente, para mejorar la experiencia de navegación y para obtener información sobre los hábitos de navegación del usuario.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">2. ¿Qué Cookies Utilizamos?</h2>
                
                <div className="mt-4 space-y-6">
                  <div className="bg-stone-50 rounded-xl p-6">
                    <h3 className="font-display text-lg font-semibold text-neutral-900 mb-2">Cookies Técnicas (Necesarias)</h3>
                    <p>Son imprescindibles para el correcto funcionamiento de la web. Sin ellas, la página no podría funcionar adecuadamente.</p>
                    <div className="mt-3 overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead>
                          <tr className="border-b border-neutral-200">
                            <th className="text-left py-2 pr-4 font-semibold">Cookie</th>
                            <th className="text-left py-2 pr-4 font-semibold">Finalidad</th>
                            <th className="text-left py-2 font-semibold">Duración</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b border-neutral-100">
                            <td className="py-2 pr-4">cookie_consent</td>
                            <td className="py-2 pr-4">Guarda tu preferencia sobre cookies</td>
                            <td className="py-2">1 año</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <div className="bg-stone-50 rounded-xl p-6">
                    <h3 className="font-display text-lg font-semibold text-neutral-900 mb-2">Cookies Analíticas</h3>
                    <p>Nos permiten analizar el comportamiento de los usuarios para mejorar la web. La información recogida es anónima.</p>
                    <p className="mt-2 text-sm text-neutral-500">Actualmente no utilizamos cookies analíticas de terceros. En caso de incorporarlas, esta política será actualizada.</p>
                  </div>

                  <div className="bg-stone-50 rounded-xl p-6">
                    <h3 className="font-display text-lg font-semibold text-neutral-900 mb-2">Cookies de Terceros</h3>
                    <p>Algunos servicios integrados en nuestra web (como WhatsApp o Instagram) pueden instalar sus propias cookies. Estas están sujetas a las políticas de privacidad de cada proveedor.</p>
                  </div>
                </div>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">3. ¿Cómo Gestionar las Cookies?</h2>
                <p>Puedes configurar tu navegador para aceptar o rechazar todas las cookies, o para que te avise cuando se intente instalar una. A continuación te indicamos cómo hacerlo en los navegadores más comunes:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer" className="text-plum-600 underline hover:text-plum-700">Google Chrome</a></li>
                  <li>• <a href="https://support.mozilla.org/es/kb/habilitar-y-deshabilitar-cookies-sitios-web-rastrear-preferencias" target="_blank" rel="noopener noreferrer" className="text-plum-600 underline hover:text-plum-700">Mozilla Firefox</a></li>
                  <li>• <a href="https://support.apple.com/es-es/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer" className="text-plum-600 underline hover:text-plum-700">Safari</a></li>
                  <li>• <a href="https://support.microsoft.com/es-es/microsoft-edge/eliminar-las-cookies-en-microsoft-edge-63947406-40ac-c3b8-57b9-2a946a29ae09" target="_blank" rel="noopener noreferrer" className="text-plum-600 underline hover:text-plum-700">Microsoft Edge</a></li>
                </ul>
                <p className="mt-4">Ten en cuenta que desactivar las cookies técnicas podría afectar al correcto funcionamiento de la web.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">4. Consentimiento</h2>
                <p>Al acceder a nuestra web por primera vez, se muestra un banner informativo sobre el uso de cookies. Si continúas navegando y aceptas las cookies, entendemos que das tu consentimiento para su uso conforme a esta política.</p>
                <p className="mt-2">Puedes retirar tu consentimiento en cualquier momento eliminando las cookies desde la configuración de tu navegador.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">5. Actualización de esta Política</h2>
                <p>Esta política de cookies puede ser modificada en función de cambios legislativos o por la incorporación de nuevos servicios en la web. Te recomendamos revisarla periódicamente.</p>
              </div>

              <div className="pt-6 border-t border-neutral-200">
                <Link href="/" className="inline-flex items-center gap-2 text-plum-600 hover:text-plum-700 font-medium transition-colors">
                  <ArrowLeft className="w-4 h-4" />
                  Volver al inicio
                </Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  )
}
