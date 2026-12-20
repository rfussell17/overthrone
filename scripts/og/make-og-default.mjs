// Builds public/img/og-default.jpg (1200x630), the share image used site-wide until per-page images exist.
// Black-and-white crop of the hero photo, dark overlay, Torchlight wordmark and the slogan.
// Run: node scripts/og/make-og-default.mjs   (re-run when the hero photo changes to the mosh-pit image)
import fs from 'node:fs'
import sharp from 'sharp'

const logoSrc = fs.readFileSync('src/components/brand/logo.tsx', 'utf8')
const wordmark = logoSrc.split('export function Wordmark')[1].match(/<path d="([^"]+)"/)[1]

const W = 1200
const H = 630
const overlay = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <rect width="100%" height="100%" fill="#141515" fill-opacity="0.62"/>
  <g transform="translate(100 250) scale(${1000 / 1033.3})" fill="#ff4c39"><path d="${wordmark}"/></g>
  <text x="100" y="420" fill="#f5e8dc" font-family="DejaVu Sans, Arial, sans-serif" font-weight="700"
    font-size="44" letter-spacing="6">ALL HAIL THE UNDERGROUND</text>
  <text x="100" y="480" fill="#f5e8dc" fill-opacity="0.8" font-family="DejaVu Sans, Arial, sans-serif"
    font-size="26">Music marketing for heavy and alternative artists</text>
</svg>`

await sharp('public/img/hero/overthrone-hero.jpg')
  .resize(W, H, { fit: 'cover', position: 'attention' })
  .grayscale()
  .composite([{ input: Buffer.from(overlay) }])
  .jpeg({ quality: 80, mozjpeg: true })
  .toFile('public/img/og-default.jpg')
console.log('public/img/og-default.jpg written')
