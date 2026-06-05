import { services } from '@/lib/services-data'
import { ServiceDetailClient } from './_components/service-detail-client'
import { notFound } from 'next/navigation'

export const dynamic = 'force-static'

export async function generateStaticParams() {
  return (services ?? [])?.map((s: any) => ({ slug: s?.slug ?? '' }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const service = services?.find((s: any) => s?.slug === params?.slug)
  if (!service) return { title: 'Servicio no encontrado' }
  return {
    title: service?.name ?? 'Servicio',
    description: service?.longDesc ?? service?.shortDesc ?? '',
  }
}

export default function ServicePage({ params }: { params: { slug: string } }) {
  const service = services?.find((s: any) => s?.slug === params?.slug)
  if (!service) notFound()
  return <ServiceDetailClient service={service} />
}
