import type { Metadata, Viewport } from 'next'
import { Inter, Plus_Jakarta_Sans } from 'next/font/google'
import { QuoteProvider } from '@/lib/quote-context'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { company, assets } from '@/lib/mock-data'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], variable: '--font-jakarta' })

export const metadata: Metadata = {
  metadataBase: new URL('https://bolechangfood.com'),
  alternates: {
    canonical: './',
  },
  title: {
    default: 'BOLECHANG | OEM & ODM Snack Food Manufacturer',
    template: '%s | BOLECHANG',
  },
  description:
    'FDA & HACCP certified China snack food factory since 2003. Wholesale gummies, dried fruits, puffed snacks and custom OEM/ODM packaging.',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '512x512', type: 'image/png' }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
}

export const viewport: Viewport = {
  themeColor: '#ffffff',
  width: 'device-width',
  initialScale: 1,
}

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: company.legalName,
      alternateName: company.brand,
      url: 'https://bolechangfood.com',
      logo: assets.logo,
      telephone: company.phone,
      foundingDate: String(company.founded),
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Dongguang Yangxia Industrial Zone, Fengjiang Town, Jiexi County',
        addressLocality: 'Jieyang',
        addressRegion: 'Guangdong',
        postalCode: '515400',
        addressCountry: 'CN',
      },
    },
    {
      '@type': 'WebSite',
      name: 'BOLECHANG Snack Food Manufacturer',
      url: 'https://bolechangfood.com',
      publisher: { '@type': 'Organization', name: company.legalName },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable} bg-background`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <QuoteProvider>
          <SiteHeader />
          <main>{children}</main>
          <SiteFooter />
        </QuoteProvider>
        {tenantId && (
          <script
            async
            src={`https://admin.globle-trade.com/api/public/analytics.js?tenantId=${encodeURIComponent(tenantId)}`}
          />
        )}
      </body>
    </html>
  )
}
