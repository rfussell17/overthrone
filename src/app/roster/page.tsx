import { PillLabel } from '@/components/brand/graphics'
import { CtaBand } from '@/components/cta-band'
import { Container } from '@/components/elements/container'
import { Heading } from '@/components/elements/heading'
import { Text } from '@/components/elements/text'
import { RosterGrid } from '@/components/roster-grid'
import { clients } from '@/data/clients'
import { site } from '@/data/site'
import { breadcrumbNode, graph, JsonLd, webPageNode } from '@/lib/schema'
import type { Metadata } from 'next'

/*
 * The Roster, added from Quinn's v1 review and Loom walkthrough (Dec 2026).
 * Quinn wants testimonials between groups of artists. CLIENT: none are published until each artist has given
 * written consent and the exact wording is approved (Open Questions). Add them to src/data/clients.ts when they
 * arrive. DRAFT copy, awaiting Quinn's approval.
 */
const title = 'The Roster: Artists We Have Worked With'
const description = `The ${clients.length} heavy and alternative artists Overthrone has run campaigns and content for, from emerging bands to major-label acts.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/roster' },
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: '/roster',
    images: [{ url: '/img/og-default.jpg', width: 1200, height: 630, alt: title }],
  },
}

export default function RosterPage() {
  const jsonLd = graph([
    webPageNode('/roster', title, description, {
      '@type': 'CollectionPage',
      breadcrumb: { '@id': `${site.url}/roster#breadcrumb` },
    }),
    breadcrumbNode('/roster', [{ name: 'The Roster', path: '/roster' }]),
  ])

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="py-16 sm:py-24">
        <Container className="flex flex-col items-start gap-7">
          <PillLabel>The Roster</PillLabel>
          <Heading className="max-w-5xl">The Roster</Heading>
          <Text size="lg" className="max-w-2xl">
            <p>
              Bands and artists we have run campaigns and content for, past and present. Heavy, alternative and the
              music around it.
            </p>
          </Text>
        </Container>
      </section>
      <section className="sand-panel bg-sand py-16 text-black sm:py-24">
        <Container>
          <RosterGrid />
        </Container>
      </section>
      <CtaBand />
    </>
  )
}
