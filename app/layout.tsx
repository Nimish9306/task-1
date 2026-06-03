import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { PersonSchema, WebsiteSchema, BreadcrumbSchema } from '@/components/schema'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: true,
  themeColor: '#0f0a1f',
}

export const metadata: Metadata = {
  title: 'Nimish Agarwal | Full-Stack Developer',
  description: 'Computer Science Engineering student and Full-Stack Developer. Building modern web experiences with React, Next.js, and cutting-edge technologies.',
  generator: 'v0.app',
  keywords: ['full-stack developer', 'web development', 'react', 'next.js', 'javascript', 'typescript'],
  authors: [{ name: 'Nimish Agarwal' }],
  creator: 'Nimish Agarwal',
  openGraph: {
    title: 'Nimish Agarwal | Full-Stack Developer',
    description: 'Exploring the intersection of design and development through modern web applications.',
    type: 'website',
    url: 'https://nimishagarwal.dev',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nimish Agarwal | Full-Stack Developer',
    description: 'Building modern web experiences',
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <PersonSchema />
        <WebsiteSchema />
        <BreadcrumbSchema />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
