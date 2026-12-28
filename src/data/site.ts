// Single source for site-wide facts. Values come from the Overthrone source-of-truth sheets.
export const site = {
  name: 'Overthrone',
  url: 'https://www.overthrone.ca', // TODO: confirm www vs bare domain before launch
  email: 'contact@overthrone.ca',
  // Quinn's v1 review (Dec 2026): the hero line is now the slogan. Old line: 'For Those Who Refuse To Blend In.'
  tagline: 'All Hail The Underground',
  // Quinn's wording, 15 Nov 2026
  positioning: 'A digital marketing agency by musicians, for musicians.',
  description:
    'Overthrone is a digital marketing agency by musicians, for musicians. Meta and Google ad campaigns and social media for heavy and alternative artists.',
  slogan: 'All Hail The Underground',
  // Quinn's v1 review (Dec 2026). Old line: 'Ready to take the next step?'
  cta: 'Grab the mic.',
  city: 'Edmonton',
  region: 'Alberta',
  country: 'CA',
  // "@overthrone.ca is our social handle". Instagram assumed; TODO: confirm other platforms.
  instagram: { handle: '@overthrone.ca', url: 'https://www.instagram.com/overthrone.ca/' },
  // No phone number anywhere on the site, at Overthrone's request.
}

export type NavItem = { label: string; href: string; children?: { label: string; href: string }[] }

// Order from the Overkill Website Plan v1 (Quinn asked for a Home link and a Services dropdown).
export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'All services', href: '/services' },
      { label: 'Digital Marketing', href: '/digital-marketing' },
      { label: 'Meta Ads', href: '/digital-marketing/meta-ads' },
      { label: 'Social Media', href: '/social-media' },
    ],
  },
  { label: 'The Roster', href: '/roster' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
]

// Shown in the footer only
export const footerNav = [
  { label: 'Services', href: '/services' },
  { label: 'Digital Marketing', href: '/digital-marketing' },
  { label: 'Meta Ads', href: '/digital-marketing/meta-ads' },
  { label: 'Social Media', href: '/social-media' },
  { label: 'The Roster', href: '/roster' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Podcast', href: '/podcast' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy', href: '/privacy' },
]
