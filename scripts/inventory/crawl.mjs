// Site inventory crawler. Rebuilds the per-URL SEO inventory used in the Drive "Site Inventory" sheets.
//
// Usage:
//   npm run build && npx next start -p 3100 &
//   node scripts/inventory/crawl.mjs http://localhost:3100 inventory-out/site.json
//   node scripts/inventory/crawl.mjs https://www.overthrone.ca inventory-out/old-site.json   (old Squarespace site)
//   python3 scripts/inventory/to_xlsx.py inventory-out/site.json inventory-out/site-inventory.xlsx
//
// URLs come from /sitemap.xml plus every internal link found while crawling, so pages missing from the
// sitemap still show up (and are flagged). Search Console numbers are filled in later from Ahrefs/GSC exports.
import * as cheerio from 'cheerio'
import fs from 'node:fs'
import path from 'node:path'

const base = (process.argv[2] || 'http://localhost:3100').replace(/\/$/, '')
const out = process.argv[3] || 'inventory-out/site.json'
const origin = new URL(base).origin
const SKIP = /\.(png|jpe?g|webp|avif|gif|svg|ico|pdf|xml|txt|mp4|webm|zip)$/i

async function get(url) {
  const res = await fetch(url, { redirect: 'manual', headers: { 'user-agent': 'site-inventory/1.0' } })
  return { status: res.status, location: res.headers.get('location'), text: res.status < 300 ? await res.text() : '' }
}

async function sitemapUrls() {
  try {
    const { text } = await get(`${base}/sitemap.xml`)
    return [...text.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim())
  } catch {
    return []
  }
}

// The sitemap may name the production host; map it back onto the crawl base.
function localise(u) {
  try {
    const url = new URL(u, base)
    return base + url.pathname.replace(/\/$/, '') || base + '/'
  } catch {
    return null
  }
}

function words(text) {
  return text.split(/\s+/).filter(Boolean).length
}

function schemaTypes($) {
  const types = []
  $('script[type="application/ld+json"]').each((_, el) => {
    try {
      const data = JSON.parse($(el).text())
      const walk = (n) => {
        if (Array.isArray(n)) return n.forEach(walk)
        if (n && typeof n === 'object') {
          if (n['@type']) types.push([].concat(n['@type']).join('/') + (n['@id'] ? ` (${n['@id']})` : ''))
          if (n['@graph']) walk(n['@graph'])
        }
      }
      walk(data)
    } catch {
      types.push('INVALID JSON-LD')
    }
  })
  return types
}

function inspect(url, html, inSitemap) {
  const $ = cheerio.load(html)
  const main = $('main').length ? $('main') : $('body')
  const clone = main.clone()
  clone.find('script,style,noscript').remove()
  const links = []
  $('a[href]').each((_, a) => {
    const href = $(a).attr('href')
    const text = $(a).text().replace(/\s+/g, ' ').trim() || $(a).attr('aria-label') || ''
    let abs
    try {
      abs = new URL(href, url)
    } catch {
      return
    }
    const internal = abs.origin === origin || href.startsWith('/')
    const inMain = main.find(a).length > 0 || $(a).closest('main').length > 0
    links.push({ href: internal ? abs.pathname : abs.href, text, internal, inMain })
  })
  const images = []
  $('img').each((_, img) => {
    images.push({
      src: $(img).attr('src') || '',
      alt: $(img).attr('alt') ?? null,
      width: $(img).attr('width') || '',
      height: $(img).attr('height') || '',
    })
  })
  const ctas = links.filter(
    (l) =>
      l.inMain &&
      l.internal &&
      /contact|work with|get in touch|grab the mic|start|inquir|book/i.test(l.text + ' ' + l.href),
  )
  return {
    url: new URL(url).pathname || '/',
    inSitemap,
    title: $('title').first().text().trim(),
    titleLength: $('title').first().text().trim().length,
    metaDescription: $('meta[name="description"]').attr('content') || '',
    metaDescriptionLength: ($('meta[name="description"]').attr('content') || '').length,
    robots: $('meta[name="robots"]').attr('content') || '',
    canonical: $('link[rel="canonical"]').attr('href') || '',
    h1: $('h1')
      .map((_, h) => $(h).text().replace(/\s+/g, ' ').trim())
      .get(),
    h2: $('h2')
      .map((_, h) => $(h).text().replace(/\s+/g, ' ').trim())
      .get(),
    wordCount: words(clone.text()),
    schema: schemaTypes($),
    ogTitle: $('meta[property="og:title"]').attr('content') || '',
    ogImage: $('meta[property="og:image"]').attr('content') || '',
    internalLinks: links.filter((l) => l.internal),
    externalLinks: links.filter((l) => !l.internal),
    ctas,
    images,
  }
}

function issuesFor(p) {
  const i = []
  if (!p.title) i.push('Missing title')
  else if (p.titleLength > 60) i.push(`Title ${p.titleLength} chars (over 60)`)
  if (!p.metaDescription) i.push('Missing meta description')
  else if (p.metaDescriptionLength > 160) i.push(`Meta description ${p.metaDescriptionLength} chars (over 160)`)
  if (p.h1.length !== 1) i.push(`${p.h1.length} H1s`)
  if (!p.canonical) i.push('No canonical')
  if (!p.schema.length) i.push('No JSON-LD')
  if (!p.ogImage) i.push('No OG image')
  if (!p.inSitemap && !/noindex/.test(p.robots)) i.push('Indexable but not in sitemap')
  const noAlt = p.images.filter((im) => im.alt === null).length
  if (noAlt) i.push(`${noAlt} images without alt`)
  if (!p.ctas.length) i.push('No CTA link in main content')
  if (p.wordCount < 300 && !/noindex/.test(p.robots)) i.push(`Thin: ${p.wordCount} words`)
  return i
}

const seeds = (await sitemapUrls()).map(localise).filter(Boolean)
const sitemapSet = new Set(seeds.map((u) => new URL(u).pathname.replace(/\/$/, '') || '/'))
const queue = [...new Set([base + '/', ...seeds])]
const seen = new Set()
const pages = []
const redirects = []
while (queue.length) {
  const url = queue.shift()
  const key = new URL(url).pathname.replace(/\/$/, '') || '/'
  if (seen.has(key) || SKIP.test(key)) continue
  seen.add(key)
  const r = await get(url)
  if (r.status >= 300 && r.status < 400) {
    redirects.push({ from: key, status: r.status, to: r.location })
    continue
  }
  if (r.status !== 200) {
    pages.push({ url: key, status: r.status, issues: [`HTTP ${r.status}`] })
    continue
  }
  const p = inspect(url, r.text, sitemapSet.has(key))
  p.status = 200
  p.issues = issuesFor(p)
  pages.push(p)
  for (const l of p.internalLinks) {
    const next = base + l.href.split('#')[0].split('?')[0]
    if (!seen.has(l.href.replace(/\/$/, '') || '/')) queue.push(next)
  }
}
pages.sort((a, b) => a.url.localeCompare(b.url))
fs.mkdirSync(path.dirname(out), { recursive: true })
fs.writeFileSync(out, JSON.stringify({ base, crawledAt: new Date().toISOString(), pages, redirects }, null, 2))
console.log(`${pages.length} pages, ${redirects.length} redirects -> ${out}`)
