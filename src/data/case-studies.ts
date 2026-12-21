// The deck's four case studies were withdrawn on 15 Nov 2026. Do not paste the old numbers back in.
// Quinn's v1 review (Dec 2026) names the new four: PARIAH, CHNNR, Heal The Hurt and Freeze The Fall.
// An entry only goes live once `consent` is true: the artist has agreed in writing to be featured with these
// figures and the figures have a logged source (Facts Master). Until then the site shows placeholder cards.
export type CaseStudy = {
  slug: string // URL: /case-studies/<slug>
  artist: string
  genre: string
  period: string
  stats: { label: string; value: string }[]
  photo?: string
  summary?: string // one or two sentences for the case-study page
  work?: string[] // what Overthrone did, as short lines
  consent: boolean // CLIENT: written consent from the artist, and a source for every figure
}

const allCaseStudies: CaseStudy[] = [
  {
    slug: 'pariah',
    artist: 'PARIAH',
    genre: 'VERIFY: genre',
    period: 'VERIFY: campaign period',
    // Figures as Quinn gave them in the v1 review. VERIFY: source screenshots and the period they cover.
    stats: [
      { label: 'Streaming growth', value: '1M+' },
      { label: 'Monthly listeners', value: '80k+' },
      { label: 'Followers', value: '60k+' },
    ],
    consent: false,
  },
  // CLIENT: CHNNR, Heal The Hurt and Freeze The Fall figures are still to come.
]

/** Only case studies with written consent are published anywhere on the site. */
export const caseStudies: CaseStudy[] = allCaseStudies.filter((study) => study.consent)

// Must accompany any figure marked with an asterisk.
export const caseStudyFootnote =
  '*Includes organic growth and algorithmic traffic for marketed assets after the campaign period.'
