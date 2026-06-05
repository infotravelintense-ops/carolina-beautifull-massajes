import { Metadata } from 'next'
import { CookiesClient } from './_components/cookies-client'

export const metadata: Metadata = {
  title: 'Política de Cookies | Beautiful Massages',
  description: 'Política de cookies de Beautiful Massages. Información sobre el uso de cookies en nuestra web.',
}

export default function CookiesPage() {
  return <CookiesClient />
}
