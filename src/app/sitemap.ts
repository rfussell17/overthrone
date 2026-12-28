import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'

import { site } from '@/data/site'
import type { MetadataRoute } from 'next'

// lastmod is the date of the last git commit touching the page's own files (or a post's `date`), never the
// build time, so search engines only see a change when content changed. Netlify builds have git history; if git
// is unavailable the entry is left without lastmod rather than given a fake one.
// /styleguide is internal and /podcast is a holding page, so both stay out.
const pages: { path: string; priority: number; files: string[] }[] = [
  { path: '/', priority: 1, files: ['src/app/page.tsx', 'src/data/clients.ts', 'src/data/services.ts'] },
  {
    path: '/digital-marketing',
    priority: 0.9,
    files: ['src/app/digital-marketing/page.tsx', 'src/data/service-pages.ts'],
  },
  {
    path: '/digital-marketing/meta-ads',
    priority: 0.9,
    files: ['src/app/digital-marketing/meta-ads/page.tsx', 'src/data/service-pages.ts'],
  },
  { path: '/social-media', priority: 0.9, files: ['src/app/social-media/page.tsx', 'src/data/service-pages.ts'] },
  { path: '/services', priority: 0.9, files: ['src/app/services/page.tsx', 'src/data/services.ts'] },
  { path: '/roster', priority: 0.6, files: ['src/app/roster/page.tsx', 'src/data/clients.ts'] },
  { path: '/about', priority: 0.7, files: ['src/app/about/page.tsx', 'src/data/team.ts'] },
  { path: '/blog', priority: 0.6, files: ['src/app/blog/page.tsx'] },
  { path: '/contact', priority: 0.8, files: ['src/app/contact/page.tsx', 'src/data/contact-form.ts'] },
  { path: '/privacy', priority: 0.2, files: ['src/app/privacy/page.tsx'] },
  // '/case-studies' and each case study: add once real case studies exist
]

function gitDate(files: string[]): Date | undefined {
  try {
    const out = execSync(`git log -1 --format=%cI -- ${files.map((f) => JSON.stringify(f)).join(' ')}`, {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim()
    return out ? new Date(out) : undefined
  } catch {
    return undefined
  }
}

// Every published post folder in src/app/blog is added automatically, using its postMeta date
// (and `updated` if a post sets one).
async function posts() {
  const dir = path.join(process.cwd(), 'src/app/blog')
  const slugs = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((e) => e.isDirectory() && fs.existsSync(path.join(dir, e.name, 'page.tsx')))
    .map((e) => e.name)
  return Promise.all(
    slugs.map(async (slug) => {
      const { postMeta } = await import(`@/app/blog/${slug}/page`)
      return { slug, date: new Date(postMeta.updated ?? postMeta.date) }
    }),
  )
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = pages.map(({ path: p, priority, files }) => ({
    url: `${site.url}${p === '/' ? '' : p}`,
    lastModified: gitDate(files),
    priority,
  }))
  for (const post of await posts()) {
    entries.push({ url: `${site.url}/blog/${post.slug}`, lastModified: post.date, priority: 0.6 })
  }
  return entries
}
