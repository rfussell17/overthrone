import fs from 'node:fs'
import path from 'node:path'

import type { Metadata } from 'next'

import { site } from '@/data/site'
import { team } from '@/data/team'
import { ORG_ID, pageId, personId, WEBSITE_ID } from '@/lib/schema'

export const SITE_URL = site.url
export const SITE_NAME = site.name
export const LOCALE = 'en_CA'
export const LANGUAGE = 'en-CA'
// TODO: add a branded 1200x630 share image at this path.
export const DEFAULT_OG_IMAGE = '/img/og-default.jpg'

const OG_SUFFIX = 'overthrone'

// Posts without a named author are credited to Overthrone. A named author must be on the team in src/data/team.ts.
const ORG_AUTHOR = { '@type': 'Organization', '@id': ORG_ID, name: SITE_NAME, url: SITE_URL }

export function postAuthor(name?: string) {
  const person = name ? team.find((p) => p.name === name) : undefined
  return person ?? null
}

function authorNode(name?: string) {
  const person = postAuthor(name)
  if (!person) return ORG_AUTHOR
  return {
    '@type': 'Person',
    '@id': personId(person.name),
    name: person.name,
    jobTitle: person.title,
    url: `${SITE_URL}/about`,
    worksFor: { '@id': ORG_ID },
  }
}

export type Faq = {
  question: string
  answer: string
  node?: React.ReactNode
}

export type PostMeta = {
  title: string
  description: string
  date: string
  /** Set when a post is materially updated; drives dateModified and sitemap lastmod. */
  updated?: string
  category: string
  keywords: string[]
  /** Name of a team member from src/data/team.ts. Leave out to credit Overthrone. */
  author?: string
}

const postPath = (slug: string) => `/blog/${slug}`
const postUrl = (slug: string) => `${SITE_URL}${postPath(slug)}`

export function ogImageUrl(slug: string) {
  const rel = `/images/blog/${slug}_${OG_SUFFIX}.jpg`
  const exists = fs.existsSync(path.join(process.cwd(), 'public', rel))
  return exists ? rel : DEFAULT_OG_IMAGE
}

export function createMetadata(
  slug: string,
  { title, description, date, updated, keywords = [], author }: PostMeta,
): Metadata {
  const image = ogImageUrl(slug)
  const authorName = postAuthor(author)?.name ?? SITE_NAME
  return {
    title,
    description,
    keywords,
    alternates: { canonical: postPath(slug) },
    authors: [{ name: authorName }],
    openGraph: {
      type: 'article',
      url: postPath(slug),
      title,
      description,
      siteName: SITE_NAME,
      locale: LOCALE,
      publishedTime: date,
      ...(updated ? { modifiedTime: updated } : {}),
      authors: [authorName],
      images: [{ url: image, width: 1200, height: 630, alt: title }],
      tags: keywords,
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  }
}

export function createArticleJsonLd(
  slug: string,
  { title, description, date, updated, category, keywords = [], author }: PostMeta,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: date,
    dateModified: updated ?? date,
    '@id': `${postUrl(slug)}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageId(postPath(slug)), isPartOf: { '@id': WEBSITE_ID } },
    url: postUrl(slug),
    image: [`${SITE_URL}${ogImageUrl(slug)}`],
    author: authorNode(author),
    publisher: { '@id': ORG_ID },
    keywords: keywords.join(', '),
    inLanguage: LANGUAGE,
    articleSection: category,
    isPartOf: { '@type': 'Blog', name: `${SITE_NAME} Blog`, url: `${SITE_URL}/blog` },
  }
}

export function createBreadcrumbJsonLd(slug: string, title: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
      { '@type': 'ListItem', position: 3, name: title, item: postUrl(slug) },
    ],
  }
}

export function createFaqJsonLd(faqs: Faq[] = []) {
  if (!faqs.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  }
}
