# Site inventory

Rebuilds the per-URL SEO inventory kept in Drive (00 Company Brain / 06 SEO data / "Site Inventory - Main site" and
"Site Inventory - Blog").

```
npm run build
npx next start -p 3100 &          # or point the crawler at a deploy preview URL
npm run inventory                 # crawl + workbooks into inventory-out/ (git-ignored)
```

Upload `inventory-out/main-site-inventory.xlsx` and `blog-inventory.xlsx` to Drive as Google Sheets. When updating an
existing inventory, copy new rows into its Issues tab rather than replacing it: the Issues tab is a living list and
rows are never deleted, only given a new Status.

What it records per URL: title and length, meta description and length, robots, canonical, H1/H2s, word count of
`<main>`, JSON-LD types and @ids, OG title/image, internal links (marked CTA, main or nav/footer) with anchor text,
external links, images with alt text. It flags: missing/long titles and descriptions, H1 count, missing canonical,
JSON-LD or OG image, indexable pages missing from the sitemap, images without alt, no CTA in main content, and pages
under 300 words.

URLs come from `/sitemap.xml` plus every internal link found, so unlinked or unlisted pages show up too.

## Business data

`src/data/site.ts` is the single source for business facts (name, URL, email, city, social, positioning). Schema,
the contact page, the footer and `llms.txt` should all read from it rather than repeating values. Team lives in
`src/data/team.ts` and services in `src/data/services.ts`; both feed the same outputs. Facts must match the Facts Master
sheet in Drive (01 Facts), which wins in any disagreement.
