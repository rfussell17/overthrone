import { site } from '@/data/site'

// Search engines and AI answer engines may crawl and cite the site; content may not be used to train models
// (Robin's decision, 20 Dec 2026). Content-Signal follows https://contentsignals.org/. Next's MetadataRoute.Robots
// can't express Content-Signal, so robots.txt is served as plain text.
export const dynamic = 'force-static'

export function GET() {
  const body = [
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    'Allow: /',
    'Disallow: /styleguide',
    '',
    `Sitemap: ${site.url}/sitemap.xml`,
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
