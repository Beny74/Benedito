
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })

export const dynamic = "force-dynamic"

const siteUrl = process.env.NEXTAUTH_URL || 'https://localhost:3000'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Benedito Santos - Terapeuta Especialista em Transformação Pessoal | Bay Area',
  description: 'Terapeuta brasileiro especialista em terapias breves na Bay Area. Método Transformação exclusivo para despertar sua consciência e ativar seu propósito. Atendimento online.',
  keywords: 'terapeuta brasileiro, terapia bay area, transformação pessoal, método transformação, psicanálise, coaching, hipnoterapia, PNL, terapia de casal, benedict santos',
  authors: [{ name: 'Benedito Santos' }],
  creator: 'Benedito Santos',
  publisher: 'Benedito Santos',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
  openGraph: {
    title: 'Benedito Santos - Terapeuta Especialista em Transformação Pessoal',
    description: 'Desperte sua consciência e ative seu propósito com o Método Transformação. Mais de uma década transformando vidas na comunidade brasileira da Bay Area.',
    url: siteUrl,
    siteName: 'Benedito Santos Terapia',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Benedito Santos - Método Transformação',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Benedito Santos - Terapeuta Especialista em Transformação Pessoal',
    description: 'Desperte sua consciência e ative seu propósito com o Método Transformação.',
    images: ['/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
