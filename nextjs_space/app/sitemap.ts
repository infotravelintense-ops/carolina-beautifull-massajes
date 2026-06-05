import { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { services } from '@/lib/services-data'

export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  const headersList = headers()
  const host = headersList?.get?.('x-forwarded-host') ?? process.env.NEXTAUTH_URL ?? 'https://beautifulmassages.es'
  const siteUrl = host?.startsWith?.('http') ? host : `https://${host}`

  const staticPages = [
    '', '/sobre-mi', '/servicios', '/testimonios', '/galeria', '/zonas', '/preguntas-frecuentes', '/contacto', '/aviso-legal', '/politica-privacidad', '/politica-cookies',
  ]?.map((path: string) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: path === '' ? 1 : 0.8,
  })) ?? []

  const servicePages = (services ?? [])?.map((s: any) => ({
    url: `${siteUrl}/servicios/${s?.slug ?? ''}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  })) ?? []

  return [...staticPages, ...servicePages]
}
