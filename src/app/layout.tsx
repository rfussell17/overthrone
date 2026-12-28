import { Analytics } from '@/components/analytics'
import { Main } from '@/components/elements/main'
import { SiteFooter } from '@/components/site-footer'
import { SiteNavbar } from '@/components/site-navbar'
import { site } from '@/data/site'
import { graph, JsonLd, siteGraph } from '@/lib/schema'
import type { Metadata } from 'next'
import { badger, justSans, know } from './fonts'
import './globals.css'

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  // Homepage owns "music marketing agency" (Keyword Owner Map). Other pages set their own title.
  title: { default: `Music Marketing Agency for Heavy Bands | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: site.name,
    locale: 'en_CA',
    title: site.name,
    description: site.description,
    images: [{ url: '/img/og-default.jpg', width: 1200, height: 630, alt: `${site.name}: ${site.slogan}` }],
  },
  twitter: { card: 'summary_large_image', images: ['/img/og-default.jpg'] },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-CA" className={`${know.variable} ${justSans.variable} ${badger.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-torchlight focus:px-4 focus:py-2 focus:font-extrabold focus:text-black"
        >
          Skip to content
        </a>
        <SiteNavbar />
        <Main id="main">{children}</Main>
        <SiteFooter />
        <Analytics />
        <JsonLd data={graph(siteGraph())} />
      </body>
    </html>
  )
}
