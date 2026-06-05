'use client'

import Link from 'next/link'
import { FadeIn } from '@/components/ui/animate'
import { Scale, ArrowLeft } from 'lucide-react'

export function AvisoLegalClient() {
  return (
    <div className="bg-stone-50 min-h-screen">
      {/* Hero */}
      <section className="relative py-24 bg-neutral-900 text-white">
        <div className="absolute inset-0 bg-gradient-to-r from-plum-900/30 to-neutral-900/80" />
        <div className="relative max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <Scale className="w-12 h-12 text-plum-400 mx-auto mb-4" />
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">Aviso Legal</h1>
            <p className="text-white/70 text-lg">Condiciones generales de uso del sitio web</p>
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
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">1. Identificación del Titular</h2>
                <ul className="space-y-1 ml-4">
                  <li>• <strong>Titular:</strong> Carolina Martínez – Beautiful Massages</li>
                  <li>• <strong>Actividad:</strong> Servicios de masajes terapéuticos y bienestar a domicilio</li>
                  <li>• <strong>Zona de actividad:</strong> Costa del Sol, Málaga (España)</li>
                  <li>• <strong>Teléfono:</strong> +34 602 719 976</li>
                  <li>• <strong>Email:</strong> carolina@beautifulmassages.es</li>
                  <li>• <strong>NIF:</strong> 26236141H</li>
                  <li>• <strong>Dirección fiscal:</strong> Calle Río Retortillo 12, Bloque 3, Bajo A, C.P. 29651 Mijas (Málaga)</li>
                  <li>• <strong>Sitio web:</strong> beautifulmassages.es</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">2. Objeto</h2>
                <p>El presente aviso legal regula el uso del sitio web beautifulmassages.es (en adelante, &quot;el sitio web&quot;), propiedad de Carolina Martínez. El acceso y uso del sitio web implica la aceptación expresa de todas las condiciones incluidas en este aviso legal.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">3. Condiciones de Uso</h2>
                <p>El usuario se compromete a utilizar el sitio web de forma diligente, correcta y lícita, y en particular se compromete a abstenerse de:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• Utilizar los contenidos con fines ilícitos o contrarios a lo establecido en este aviso legal.</li>
                  <li>• Reproducir, copiar, distribuir o modificar los contenidos sin autorización expresa.</li>
                  <li>• Realizar acciones que puedan dañar, sobrecargar o deteriorar el sitio web.</li>
                  <li>• Introducir virus informáticos o cualquier otro sistema que pueda causar daños.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">4. Propiedad Intelectual</h2>
                <p>Todos los contenidos del sitio web (textos, imágenes, logotipos, diseño gráfico, código fuente, etc.) son propiedad de Beautiful Massages o de sus legítimos propietarios, y están protegidos por las leyes de propiedad intelectual e industrial.</p>
                <p className="mt-2">Queda prohibida la reproducción total o parcial de los contenidos de este sitio web sin autorización expresa y por escrito de Beautiful Massages.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">5. Exclusión de Responsabilidad</h2>
                <p>Beautiful Massages no se hace responsable de:</p>
                <ul className="mt-3 space-y-2 ml-4">
                  <li>• Los daños que pudieran derivarse del uso inadecuado de la web.</li>
                  <li>• La falta de disponibilidad, continuidad o calidad del funcionamiento del sitio web.</li>
                  <li>• Los contenidos de sitios web de terceros a los que se pueda acceder mediante enlaces.</li>
                  <li>• La presencia de virus o elementos dañinos en los contenidos que pudieran producir alteraciones en los sistemas informáticos.</li>
                </ul>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">6. Enlaces Externos</h2>
                <p>El sitio web puede contener enlaces a sitios web de terceros (WhatsApp, Instagram, etc.). Beautiful Massages no se responsabiliza de los contenidos ni de las políticas de privacidad de dichos sitios externos.</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">7. Legislación Aplicable</h2>
                <p>Las presentes condiciones se rigen por la legislación española. Para la resolución de cualquier controversia que pudiera surgir, las partes se someten a los Juzgados y Tribunales de Málaga (España).</p>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-neutral-900 mb-4">8. Modificaciones</h2>
                <p>Beautiful Massages se reserva el derecho de modificar en cualquier momento la presentación, configuración y contenido del sitio web, así como las condiciones requeridas para su acceso y/o utilización.</p>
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
