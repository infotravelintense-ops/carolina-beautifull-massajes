import { Metadata } from 'next'
import { PrivacidadClient } from './_components/privacidad-client'

export const metadata: Metadata = {
  title: 'Política de Privacidad | Beautiful Massages',
  description: 'Política de privacidad de Beautiful Massages. Información sobre cómo tratamos tus datos personales.',
}

export default function PrivacidadPage() {
  return <PrivacidadClient />
}
