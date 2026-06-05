import { DM_Sans, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { ChunkLoadErrorHandler } from '@/components/chunk-load-error-handler'
import { LanguageProvider } from '@/lib/language-context'

export const dynamic = 'force-dynamic'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-sans' })
const jakartaSans = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-display' })
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' })

export async function generateMetadata() {
  const siteUrl = process.env.NEXTAUTH_URL || 'https://beautifulmassages.es'
  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: 'Beautiful Massages | Masajes a Domicilio en Costa del Sol',
      template: '%s | Beautiful Massages',
    },
    description: 'Masajes terapéuticos a domicilio en Málaga, Torremolinos, Benalmádena, Fuengirola, Mijas y Marbella. Carolina Martínez, masoterapeuta profesional.',
    keywords: ['masajes a domicilio', 'masajes Costa del Sol', 'masajista Málaga', 'masaje relajante', 'masaje deportivo', 'Reiki', 'Beautiful Massages'],
    icons: {
      icon: '/favicon.svg',
      shortcut: '/favicon.svg',
    },
    openGraph: {
      title: 'Beautiful Massages | Masajes a Domicilio en Costa del Sol',
      description: 'Tu experiencia de spa directamente en tu hogar. Masajes terapéuticos profesionales en toda la Costa del Sol.',
      images: ['/og-image.png'],
      type: 'website',
    },
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script src="https://apps.abacus.ai/chatllm/appllm-lib.js" />
      </head>
      <body className={`${dmSans.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} font-sans`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <LanguageProvider>
            {children}
            <Toaster />
            <ChunkLoadErrorHandler />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
