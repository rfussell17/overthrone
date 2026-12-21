import { ArrowLink } from '@/components/arrow-link'
import { Chevrons, PillLabel } from '@/components/brand/graphics'
import { StackedHeadline } from '@/components/brand/stacked-headline'
import { CaseStudyGrid } from '@/components/case-study-grid'
import { CtaBand } from '@/components/cta-band'
import { ButtonLink, PlainButtonLink } from '@/components/elements/button'
import { Container } from '@/components/elements/container'
import { Subheading } from '@/components/elements/subheading'
import { Text } from '@/components/elements/text'
import { RosterGrid } from '@/components/roster-grid'
import { TeamGrid } from '@/components/team-grid'
import { pillars } from '@/data/services'
import { site } from '@/data/site'
import Image from 'next/image'
import Link from 'next/link'

/*
 * SCAFFOLD HOMEPAGE
 * Structure follows Quinn's answers of 15 Nov 2026: marketing only, two service pillars, the list of 40 clients,
 * and every call to action leading to the inquiry form at /contact. Updated from Quinn's v1 review (Dec 2026):
 * new hero line, the orange "Tell your story" bar removed, "find your fans", and The Roster.
 * Copy marked DRAFT was written for the site and still needs Overthrone's approval.
 */

function Hero() {
  return (
    <section id="hero" className="relative isolate flex min-h-[calc(100svh-4rem)] items-center overflow-hidden">
      {/* Static hero image. Swap the file at public/img/hero/overthrone-hero.jpg to change it.
          CLIENT: Quinn wants a black-and-white mosh-pit photo here (v1 review). Replace once an approved image arrives. */}
      <Image src="/img/hero/overthrone-hero.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-black/85 via-black/45 to-black/10" />
      <Container className="flex flex-col gap-8 py-20">
        {/* Hero line from Quinn's v1 review (Dec 2026). Quinn has a wordmark version that can replace this text. */}
        <StackedHeadline as="h1" lines={['All', 'Hail', 'The', 'Underground']} accent={1} size="wide" withIcon />
        <Text size="lg" className="max-w-xl text-white">
          <p>{site.positioning}</p>
        </Text>
        <div className="flex flex-wrap items-center gap-4">
          <ButtonLink href="/contact" size="lg">
            Work with us
          </ButtonLink>
          <PlainButtonLink href="#what-we-do" size="lg" color="light">
            What we do
          </PlainButtonLink>
        </div>
      </Container>
    </section>
  )
}

function WhatWeDo() {
  return (
    <section id="what-we-do" className="py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex max-w-3xl flex-col gap-6">
          <PillLabel>What we do</PillLabel>
          <Subheading>Find your fans</Subheading>
          {/* DRAFT copy built on Quinn's v1 review ("two levers pulled at the same time"), awaiting his approval. */}
          <Text size="lg" className="flex flex-col gap-5">
            <p>
              We pull two levers at the same time. Paid campaigns put your music in front of people who have never heard
              it. Organic content finds fans on its own, and gives everyone who arrives a reason to stay.
            </p>
            <p>Run together, each one makes the other work harder.</p>
          </Text>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {pillars.map((pillar) => (
            <article key={pillar.name} className="flex flex-col gap-5 rounded-md border border-stone/60 p-7">
              <h3 className="font-display text-lg/6 text-torchlight">
                <Link href={pillar.href} className="underline-offset-4 hover:underline">
                  {pillar.name}
                </Link>
              </h3>
              <p className="font-extrabold text-white">{pillar.summary}</p>
              <ul className="flex flex-col gap-2 text-sm/6 text-ink">
                {pillar.services.map((service) => (
                  <li key={service} className="flex gap-3">
                    <Chevrons className="mt-[0.45em] text-torchlight" />
                    {service}
                  </li>
                ))}
              </ul>
              <ArrowLink href={pillar.href} className="mt-auto pt-2">
                {pillar.linkLabel}
              </ArrowLink>
            </article>
          ))}
        </div>
      </Container>
    </section>
  )
}

function Results() {
  return (
    <section id="results" className="border-y border-stone/40 py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex max-w-3xl flex-col gap-6">
          <PillLabel>Results</PillLabel>
          <Subheading>Growth you can count</Subheading>
        </div>
        <CaseStudyGrid />
        <ArrowLink href="/case-studies">All case studies</ArrowLink>
      </Container>
    </section>
  )
}

function WhoWeAre() {
  return (
    <section id="who-we-are" className="py-20 sm:py-28">
      <Container className="flex flex-col gap-14">
        <div className="flex max-w-3xl flex-col gap-6">
          <PillLabel>Who we are</PillLabel>
          <Subheading>By musicians, for musicians</Subheading>
          {/* DRAFT copy, written at Quinn's request and awaiting his approval. */}
          <Text size="lg">
            <p>
              Overthrone is a digital marketing agency built by musicians, for musicians. We work with heavy and
              alternative artists who want a real audience, not a borrowed trend. We run the ad campaigns, shape the
              content and grow the following, then report back in numbers you can check: streams, listeners, followers,
              tickets.
            </p>
          </Text>
        </div>
        <TeamGrid />
        <ArrowLink href="/about">More about us</ArrowLink>
      </Container>
    </section>
  )
}

function Roster() {
  return (
    <section id="roster" className="sand-panel bg-sand py-20 text-black sm:py-28">
      <Container className="flex flex-col gap-12">
        <div className="flex max-w-3xl flex-col gap-6">
          {/* Renamed from "Meet our clients" per Quinn's v1 review: some are alumni, and not all are underground. */}
          <PillLabel>The Roster</PillLabel>
          <Subheading>Artists we have worked with</Subheading>
        </div>
        <RosterGrid limit={15} />
        <ArrowLink href="/roster">See the full roster</ArrowLink>
      </Container>
    </section>
  )
}

export default function Page() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <Results />
      <WhoWeAre />
      <Roster />
      <CtaBand />
    </>
  )
}
