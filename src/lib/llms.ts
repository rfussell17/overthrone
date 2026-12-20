// Plain-text and Markdown copies of the site for AI assistants (llms.txt, llms-full.txt, /md/*).
// Everything is generated from src/data so it can never drift from the pages. Keep facts in step with the
// Facts Master sheet in Drive.
import fs from 'node:fs'
import path from 'node:path'

import { clients } from '@/data/clients'
import { digitalMarketing, metaAds, socialMedia, whatToExpect, type ServicePage } from '@/data/service-pages'
import { pillars } from '@/data/services'
import { site } from '@/data/site'
import { team } from '@/data/team'
import type { Faq, PostMeta } from '@/lib/post-metadata'

// The entity sentence (High-impact facts for AI search, row 1). DRAFT until Quinn approves it.
export const entitySentence =
  'Overthrone is a digital marketing agency by musicians, for musicians, based in Edmonton, Alberta, that runs Meta and YouTube ad campaigns and social media for heavy and alternative artists, most of them in the United States.'

export const servicePages: ServicePage[] = [digitalMarketing, metaAds, socialMedia]

export async function blogPosts(): Promise<{ slug: string; meta: PostMeta; faqs: Faq[] }[]> {
  const dir = path.join(process.cwd(), 'src/app/blog')
  const slugs = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'page.tsx')))
    .map((e) => e.name)
  return Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/app/blog/${slug}/page`)
      return { slug, meta: mod.postMeta as PostMeta, faqs: (mod.faqs as Faq[]) ?? [] }
    }),
  )
}

const url = (p: string) => `${site.url}${p === '/' ? '' : p}`
const md = (p: string) => `${site.url}/md${p === '/' ? '' : p}`

function serviceMarkdown(page: ServicePage) {
  const out = [`# ${page.heading}`, '', page.intro, '', `Page: ${url(page.path)}`, '', `## ${page.includedTitle}`, '']
  for (const item of page.included) out.push(`- **${item.title}:** ${item.body}`)
  if (page.steps) {
    out.push('', '## How it works', '')
    page.steps.forEach((s, i) => out.push(`${i + 1}. **${s.title}:** ${s.body}`))
  }
  if (page.straightTalk) {
    out.push('', `## ${page.straightTalk.title}`, '')
    for (const p of page.straightTalk.points) out.push(`- ${p}`)
  }
  out.push('', '## Questions', '')
  for (const f of page.faqs) out.push(`### ${f.q}`, '', f.a, '')
  return out.join('\n')
}

function homeMarkdown() {
  return [
    `# ${site.name}`,
    '',
    `> ${entitySentence}`,
    '',
    `Slogan: ${site.slogan}`,
    '',
    '## Services',
    '',
    ...servicePages.map((p) => `- [${p.metaTitle}](${md(p.path)}): ${p.metaDescription}`),
    '',
    '## The Roster',
    '',
    clients.map((c) => c.name).join(', '),
    '',
    '## Contact',
    '',
    `- Email: ${site.email}`,
    `- Instagram: ${site.instagram.handle} (${site.instagram.url})`,
    `- Inquiry form: ${url('/contact')}`,
    `- Based in ${site.city}, Alberta, Canada. No phone line.`,
    '',
  ].join('\n')
}

function servicesMarkdown() {
  const out = ['# Music marketing services', '', `Page: ${url('/services')}`, '']
  for (const p of pillars) {
    out.push(`## ${p.name}`, '', p.summary, '', ...p.services.map((x) => `- ${x}`), '', `More: ${md(p.href)}`, '')
  }
  out.push('## What to expect', '', ...whatToExpect.points.map((x) => `- ${x}`), '')
  return out.join('\n')
}

function rosterMarkdown() {
  return ['# The Roster', '', `Page: ${url('/roster')}`, '', ...clients.map((c) => `- ${c.name}`), ''].join('\n')
}

function aboutMarkdown() {
  const out = [`# About ${site.name}`, '', site.positioning, '', '## Team', '']
  for (const p of team) out.push(`### ${p.name}, ${p.title}`, '', p.bio ?? '', '')
  return out.join('\n')
}

/** Markdown copy of a page, keyed by its site path. */
export async function pageMarkdown(p: string): Promise<string | null> {
  if (p === '/') return homeMarkdown()
  if (p === '/about') return aboutMarkdown()
  if (p === '/services') return servicesMarkdown()
  if (p === '/roster') return rosterMarkdown()
  const service = servicePages.find((s) => s.path === p)
  if (service) return serviceMarkdown(service)
  const post = (await blogPosts()).find((b) => `/blog/${b.slug}` === p)
  if (post) {
    const out = [
      `# ${post.meta.title}`,
      '',
      post.meta.description,
      '',
      `Published ${post.meta.date}${post.meta.updated ? `, updated ${post.meta.updated}` : ''}. Full article: ${url(p)}`,
      '',
      '## Questions',
      '',
    ]
    for (const f of post.faqs) out.push(`### ${f.question}`, '', f.answer, '')
    return out.join('\n')
  }
  return null
}

export async function markdownPaths() {
  return [
    '/',
    '/about',
    '/services',
    '/roster',
    ...servicePages.map((s) => s.path),
    ...(await blogPosts()).map((b) => `/blog/${b.slug}`),
  ]
}

export async function llmsTxt() {
  const posts = await blogPosts()
  return [
    `# ${site.name}`,
    '',
    `> ${entitySentence}`,
    '',
    'Overthrone does not guarantee streams and does not sell playlist placements. Ads run from the agency account, with weekly reports of spend and results. Individual campaigns and monthly retainers are available. Prices are in US dollars. Most clients are in the United States.',
    '',
    '## Services',
    '',
    `- [Music marketing services](${md('/services')}): both pillars on one page`,
    ...servicePages.map((s) => `- [${s.metaTitle}](${md(s.path)}): ${s.metaDescription}`),
    '',
    '## About',
    '',
    `- [About and team](${md('/about')}): ${team.map((t) => `${t.name} (${t.title})`).join(', ')}`,
    `- [Home](${md('/')})`,
    `- [The Roster](${md('/roster')}): ${clients.length} artists, past and present`,
    `- [Contact](${url('/contact')}): inquiry form; email ${site.email}`,
    '',
    '## Blog',
    '',
    ...posts.map((b) => `- [${b.meta.title}](${md(`/blog/${b.slug}`)}): ${b.meta.description}`),
    '',
    '## Optional',
    '',
    `- [Full text for AI assistants](${site.url}/llms-full.txt)`,
    '',
  ].join('\n')
}

export async function llmsFullTxt() {
  const parts = [`# ${site.name}: full site text`, '', `> ${entitySentence}`, '']
  for (const p of await markdownPaths()) {
    parts.push('---', '', (await pageMarkdown(p)) ?? '', '')
  }
  return parts.join('\n')
}
