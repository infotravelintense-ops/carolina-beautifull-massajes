import { Metadata } from 'next'
import { PreguntasFrecuentesClient } from './_components/preguntas-frecuentes-client'

export const metadata: Metadata = {
  title: 'Preguntas Frecuentes | Beautiful Massages',
  description: 'Resuelve todas tus dudas sobre los masajes a domicilio de Beautiful Massages en Costa del Sol. Cómo funciona, precios, zonas, preparación y más.',
}

export default function PreguntasFrecuentesPage() {
  return <PreguntasFrecuentesClient />
}
