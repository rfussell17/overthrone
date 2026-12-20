import { markdownPaths, pageMarkdown } from '@/lib/llms'

// Markdown copies of pages for AI assistants: /md (home), /md/about, /md/digital-marketing, /md/blog/<slug> …
export const dynamic = 'force-static'
export const dynamicParams = false

export async function generateStaticParams() {
  return (await markdownPaths()).map((p) => ({ path: p === '/' ? [] : p.slice(1).split('/') }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ path?: string[] }> }) {
  const { path } = await params
  const body = await pageMarkdown('/' + (path ?? []).join('/'))
  if (!body) return new Response('Not found', { status: 404 })
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', 'X-Robots-Tag': 'noindex' } })
}
