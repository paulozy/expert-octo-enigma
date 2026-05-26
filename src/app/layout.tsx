import { About, Contact, Header, Hero, Portfolio, Services } from '@/components'
import '@/globals.css'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'luucck - Editor de Vídeo Profissional',
  description: 'Edição de vídeo profissional, especializado em reels do Instagram e conteúdo viral. Transformando ideias em vídeos incríveis.',
  keywords: 'edição de vídeo, reels instagram, video editor, motion graphics, cinematografia',
  authors: [{ name: 'luucck' }],
  openGraph: {
    title: 'luucck - Editor de Vídeo Profissional',
    description: 'Edição de vídeo profissional, especializado em reels do Instagram',
    url: 'https://luucck.com',
    siteName: 'luucck',
    locale: 'pt_BR',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#050505" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="antialiased">
        <Header />
        <main className="pt-16">
          <Hero />
          <Portfolio />
          <Services />
          <About />
          <Contact />
        </main>
        {children}
      </body>
    </html>
  )
}
