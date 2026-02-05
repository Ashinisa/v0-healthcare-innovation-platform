import React from "react"
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: {
    default: 'HealthInnovate Hub - Healthcare Innovation Marketplace',
    template: '%s | HealthInnovate Hub',
  },
  description: 'Discover cutting-edge healthcare solutions, connect with innovators, and stay updated on industry trends. Your comprehensive marketplace for healthcare innovation.',
  keywords: ['healthcare', 'innovation', 'medical technology', 'digital health', 'telemedicine', 'healthtech', 'biotech'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'HealthInnovate Hub',
  },
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#00B4D8' },
    { media: '(prefers-color-scheme: dark)', color: '#0A1628' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  )
}
