// app/layout.tsx (or similar file)

import './globals.css'

import { Analytics } from '@vercel/analytics/react'
import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { Arsenal, Cinzel, Montserrat } from 'next/font/google'

import Container from './components/Container'
import { LanguageProvider } from './components/context/LanguageProvider'

const arsenal = Arsenal({
  variable: '--font-family-arsenal',
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
})
const montserrat = Montserrat({
  variable: '--font-family-montserrat',
  weight: ['200', '300', '400', '500', '600', '700'],
  style: ['normal'],
  subsets: ['latin'],
})
const cinzel = Cinzel({
  variable: '--font-family-cinzel',
  weight: ['800', '500', '400', '700', '900'],
  style: ['normal'],
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Joël Bardeau',
  description: 'Artiste Auteur',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const language = cookies().get('language')?.value === 'en' ? 'en' : 'fr'

  return (
    <html
      lang={language}
      className={`${montserrat.variable} ${arsenal.variable} ${cinzel.variable}`}
    >
      <body className="h-full bg-white font-cinzel">
        <LanguageProvider initialLanguage={language}>
          <Container>
            {children}
            <Analytics />
          </Container>
        </LanguageProvider>
      </body>
    </html>
  )
}
