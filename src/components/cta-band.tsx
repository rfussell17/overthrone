import { StackedHeadline } from '@/components/brand/stacked-headline'
import { Container } from '@/components/elements/container'
import Link from 'next/link'

/** Full-width Torchlight call to action that closes every page. Headline from Quinn's v1 review (Dec 2026). */
export function CtaBand() {
  return (
    <section className="bg-torchlight py-20 text-black sm:py-24">
      <Container className="flex flex-col items-start gap-8">
        <StackedHeadline lines={['Grab', 'the mic.']} color="black" />
        {/* DRAFT line, awaiting Quinn's copy pass. */}
        <p className="max-w-xl text-lg/8 font-normal">Tell us where the band is now and where you want it to go.</p>
        <Link
          href="/contact"
          className="inline-flex min-h-11 items-center rounded-full bg-black px-6 py-2.5 text-sm/7 font-extrabold tracking-wide text-white hover:bg-stone"
        >
          Tell us about your band
        </Link>
      </Container>
    </section>
  )
}
