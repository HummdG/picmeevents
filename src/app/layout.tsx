import type { Metadata } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import Navigation from '@/components/layout/Navigation'
import Footer from '@/components/layout/Footer'
import FloatingWhatsApp from '@/components/ui/FloatingWhatsApp'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : 'http://localhost:3000'
  ),
  title: 'Pic Me Events | Luxury Event Styling & Experiences',
  description:
    'Bespoke event styling, luxury installations, and unforgettable experiences. Pic Me Events crafts extraordinary moments for weddings, birthdays, and celebrations.',
  keywords: [
    'event styling',
    'luxury events',
    'wedding styling',
    'event installations',
    'photo booth hire',
    'birthday experiences',
    'mirror photo booth',
    '360 video booth',
  ],
  openGraph: {
    title: 'Pic Me Events | Luxury Event Styling & Experiences',
    description:
      'Bespoke event styling, luxury installations, and unforgettable experiences.',
    siteName: 'Pic Me Events',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pic Me Events | Luxury Event Styling & Experiences',
    description:
      'Bespoke event styling, luxury installations, and unforgettable experiences.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/brand/logo.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/brand/logo.png', sizes: '180x180', type: 'image/png' },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable}`}
      style={{ fontFamily: 'var(--font-body)' }}
    >
      <body className="bg-black text-white antialiased">
        <Navigation />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  )
}
