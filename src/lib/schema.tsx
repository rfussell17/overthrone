// One JSON-LD graph for the whole site. Every node has a stable @id so pages can reference the business, the
// website and people instead of repeating them. All values come from src/data (site.ts is the single source for
// business facts; it must match the Facts Master sheet in Drive).
import { site } from '@/data/site'
import { team } from '@/data/team'

export const ORG_ID = `${site.url}/#org`
export const WEBSITE_ID = `${site.url}/#website`
export const personId = (name: string) => `${site.url}/about#${name.toLowerCase().replace(/[^a-z]+/g, '-')}`
export const pageId = (path: string) => `${site.url}${path === '/' ? '' : path}#webpage`

// Wikidata topics for the services (Service.about / Organization.knowsAbout). IDs checked 20 Dec 2026:
// Q624902 online advertising, Q202833 social media, Q558685 content marketing.
export const topics = {
  onlineAdvertising: { '@type': 'Thing', name: 'Online advertising', sameAs: 'https://www.wikidata.org/wiki/Q624902' },
  socialMedia: { '@type': 'Thing', name: 'Social media', sameAs: 'https://www.wikidata.org/wiki/Q202833' },
  contentMarketing: { '@type': 'Thing', name: 'Content marketing', sameAs: 'https://www.wikidata.org/wiki/Q558685' },
}

export function siteGraph() {
  return [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': ORG_ID,
      name: site.name,
      url: site.url,
      email: site.email,
      description: site.description,
      slogan: site.slogan,
      logo: { '@type': 'ImageObject', url: `${site.url}/icon.png` },
      image: `${site.url}/img/og-default.jpg`,
      // City only: Overthrone has no public street address. No phone number, at Overthrone's request.
      address: {
        '@type': 'PostalAddress',
        addressLocality: site.city,
        addressRegion: 'AB',
        addressCountry: site.country,
      },
      areaServed: [
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'United States' },
      ],
      knowsAbout: [topics.onlineAdvertising, topics.socialMedia, topics.contentMarketing],
      employee: team.map((p) => ({ '@id': personId(p.name) })),
      sameAs: [site.instagram.url],
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: site.url,
      name: site.name,
      inLanguage: 'en-CA',
      publisher: { '@id': ORG_ID },
    },
    ...team.map((p) => ({
      '@type': 'Person',
      '@id': personId(p.name),
      name: p.name,
      jobTitle: p.title,
      worksFor: { '@id': ORG_ID },
      ...(p.bio ? { description: p.bio } : {}),
    })),
  ]
}

export function webPageNode(path: string, name: string, description?: string, extra: Record<string, unknown> = {}) {
  return {
    '@type': 'WebPage',
    '@id': pageId(path),
    url: `${site.url}${path === '/' ? '' : path}`,
    name,
    ...(description ? { description } : {}),
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    inLanguage: 'en-CA',
    ...extra,
  }
}

export function breadcrumbNode(path: string, trail: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${site.url}${path}#breadcrumb`,
    itemListElement: [{ name: 'Home', path: '/' }, ...trail].map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: `${site.url}${t.path === '/' ? '' : t.path}`,
    })),
  }
}

export function graph(nodes: unknown[]) {
  return { '@context': 'https://schema.org', '@graph': nodes }
}

export function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
