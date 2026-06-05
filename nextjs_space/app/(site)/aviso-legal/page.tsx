import { Metadata } from 'next'
import { AvisoLegalClient } from './_components/aviso-legal-client'

export const metadata: Metadata = {
  title: 'Aviso Legal | Beautiful Massages',
  description: 'Aviso legal de Beautiful Massages. Condiciones de uso y responsabilidades.',
}

export default function AvisoLegalPage() {
  return <AvisoLegalClient />
}
