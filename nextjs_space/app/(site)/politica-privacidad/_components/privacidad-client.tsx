'use client'

import Link from 'next/link'
import { FadeIn } from '@/components/ui/animate'
import { Shield, ArrowLeft } from 'lucide-react'

export function PrivacidadClient() {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-neutral-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-plum-900/30 to-neutral-900/80" />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <Shield className="w-12 h-12 text-plum-400 mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Política de Privacidad</h1>
            <p className="text-white/70 text-lg">Tu privacidad es importante para nosotros</p>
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
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">1. Responsable del Tratamiento</h2>
                <p>El responsable del tratamiento de sus datos personales es:</p>
                <ul className="mt-3 space-y-1 ml-4">
                  <li>• <strong>Nombre:</strong> Carolina Martínez – Beautiful Massages</li>
                  <li>• <strong>Actividad:</strong> Servicios de masajes terapéuticos a domicilio</li>
                  <li>• <strong>Zona de servicio:</strong> Costa del Sol (Málaga)</li>
                  <li>• <strong>Teléfono:</strong> +34 602 719 976</li>
                  <li>• <strong>Email:</strong> carolina@beautifulmassages.es</li>
                  <li>• <strong>NIF:</strong> 26236141H</li>
                  <li>• <strong>Dirección fiscal:</strong> Calle Río Retortillo 12, Bloque 3, Bajo A, C.P. 29651 Mijas (Málaga)</li>
                  <li>• <strong>Web:</strong> beautifulmassages.es</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">2. Datos que Recopilamos</h2>
                <p>Recopilamos los datos que nos proporcionas voluntariamente a través de:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• <strong>Formulario de contacto:</strong> Nombre, email, teléfono, servicio de interés y mensaje.</li>
                  <li>• <strong>WhatsApp:</strong> Número de teléfono y contenido de la conversación.</li>
                  <li>• <strong>Cookies:</strong> Datos de navegación anónimos (ver <Link href="/politica-cookies" className="text-plum-600 underline hover:text-plum-700">Política de Cookies</Link>).</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">3. Finalidad del Tratamiento</h2>
                <p>Tratamos tus datos con las siguientes finalidades:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• Responder a tus consultas y solicitudes de información.</li>
                  <li>• Gestionar la reserva y prestación de servicios de masaje.</li>
                  <li>• Enviarte comunicaciones relacionadas con tu solicitud.</li>
                  <li>• Mejorar nuestros servicios y la experiencia de navegación.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">4. Base Legal</h2>
                <p>El tratamiento de tus datos se basa en:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• <strong>Consentimiento:</strong> Al enviarnos tus datos a través del formulario de contacto o WhatsApp.</li>
                  <li>• <strong>Ejecución de contrato:</strong> Para la prestación del servicio de masajes contratado.</li>
                  <li>• <strong>Interés legítimo:</strong> Para la mejora de nuestros servicios.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">5. Conservación de Datos</h2>
                <p>Los datos personales se conservarán mientras sean necesarios para la finalidad para la que fueron recogidos y mientras no se solicite su supresión. Los datos de contacto se conservarán durante un máximo de 2 años desde la última comunicación.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">6. Destinatarios</h2>
                <p>No se cederán datos a terceros, salvo obligación legal. Utilizamos servicios de alojamiento web y correo electrónico para gestionar las comunicaciones, los cuales cumplen con la normativa europea de protección de datos.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">7. Derechos del Usuario</h2>
                <p>Puedes ejercer los siguientes derechos en cualquier momento contactando con nosotros:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• <strong>Acceso:</strong> Conocer qué datos personales tenemos sobre ti.</li>
                  <li>• <strong>Rectificación:</strong> Corregir datos inexactos o incompletos.</li>
                  <li>• <strong>Supresión:</strong> Solicitar la eliminación de tus datos.</li>
                  <li>• <strong>Oposición:</strong> Oponerte al tratamiento de tus datos.</li>
                  <li>• <strong>Limitación:</strong> Solicitar la limitación del tratamiento.</li>
                  <li>• <strong>Portabilidad:</strong> Recibir tus datos en un formato estructurado.</li>
                </ul>
                <p className="mt-4">Para ejercer cualquiera de estos derechos, puedes contactarnos a través del teléfono <strong>+34 602 719 976</strong> o mediante el <Link href="/contacto" className="text-plum-600 underline hover:text-plum-700">formulario de contacto</Link>.</p>
                <p className="mt-2">También tienes derecho a presentar una reclamación ante la Agencia Española de Protección de Datos (AEPD) en <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer" className="text-plum-600 underline hover:text-plum-700">www.aepd.es</a>.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">8. Seguridad</h2>
                <p>Adoptamos las medidas técnicas y organizativas adecuadas para garantizar la seguridad de tus datos personales y evitar su alteración, pérdida, tratamiento o acceso no autorizado.</p>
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
