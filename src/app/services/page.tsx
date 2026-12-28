import { ArrowLink } from '@/components/arrow-link'
import { Chevrons, PillLabel } from '@/components/brand/graphics'
import { CtaBand } from '@/components/cta-band'
import { ButtonLink } from '@/components/elements/button'
import { Container } from '@/components/elements/container'
import { Heading } from '@/components/elements/heading'
import { Subheading } from '@/components/elements/subheading'
import { Text } from '@/components/elements/text'
import { whatToExpect } from '@/data/service-pages'
import { pillars } from '@/data/services'
import { site } from '@/data/site'
import { breadcrumbNode, graph, JsonLd, ORG_ID, webPageNode } from '@/lib/schema'
import type { Metadata } from 'next'
import Link from 'next/link'

/*
 * Services hub, added from Quinn's v1 review ("combine Digital Marketing and Social Media under Services").
 * Owns "music marketing services" in the Keyword Owner Map. The pillar pages keep their own URLs.
 * ALL COPY HERE IS DRAFT, awaiting Quinn's approval.
 */
const title = 'Music Marketing Services for Heavy Bands'
const description =
  'Ad campaigns and organic social media for heavy and alternative artists, run together. Meta and YouTube ads, Trial Reels, content creation, audits and consulting.'

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/services' },
  openGraph: {
    title: `${title} | ${site.name}`,
    description,
    url: '/services',
    images: [{ url: '/img/og-default.jpg', width: 1200, height: 630, alt: title }],
  },
}

export default function ServicesPage() {
  const jsonLd = graph([
    webPageNode('/services', title, description, {
      '@type': 'CollectionPage',
      breadcrumb: { '@id': `${site.url}/services#breadcrumb` },
      about: { '@id': ORG_ID },
      hasPart: pillars.map((p) => ({ '@id': `${site.url}${p.href}#service` })),
    }),
    breadcrumbNode('/services', [{ name: 'Services', path: '/services' }]),
  ])

  return (
    <>
      <JsonLd data={jsonLd} />
      <section className="py-16 sm:py-24">
        <Container className="flex flex-col items-start gap-7">
          <PillLabel>Services</PillLabel>
          <Heading className="max-w-5xl">Music marketing services</Heading>
          <Text size="lg" className="max-w-2xl">
            <p>
              Two levers, pulled at the same time: paid campaigns that reach people who have never heard you, and
              organic content that finds fans on its own and keeps them around.
            </p>
          </Text>
          <ButtonLink href="/contact" size="lg">
            Work with us
          </ButtonLink>
        </Container>
      </section>

      <section className="border-t border-stone/40 py-16 sm:py-24">
        <Container className="grid gap-6 lg:grid-cols-2">
          {pillars.map((pillar) => (
            <article key={pillar.name} className="flex flex-col gap-5 rounded-md border border-stone/60 p-7">
              <h2 className="font-display text-xl/7 text-torchlight">
                <Link href={pillar.href} className="underline-offset-4 hover:underline">
                  {pillar.name}
                </Link>
              </h2>
              <p className="font-extrabold text-white">{pillar.summary}</p>
              <ul className="flex flex-col gap-2 text-[1rem]/7 text-ink">
                {pillar.services.map((service) => (
                  <li key={service} className="flex gap-3">
                    <Chevrons className="mt-[0.55em] text-torchlight" />
                    {service}
                  </li>
                ))}
              </ul>
              <ArrowLink href={pillar.href} className="mt-auto pt-2">
                {pillar.linkLabel}
              </ArrowLink>
            </article>
          ))}
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-5">
          <Subheading className="lg:col-span-2">{whatToExpect.title}</Subheading>
          <ul className="flex flex-col lg:col-span-3">
            {whatToExpect.points.map((point) => (
              <li key={point} className="border-t border-stone/60 py-5 text-lg/8 text-ink last:border-b">
                {point}
              </li>
            ))}
            <li className="py-5 text-lg/8 text-ink">
              We are based in {site.city}, {site.region}. Most of our clients are in the United States, and we work with
              bands in Europe too.
            </li>
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  )
}
