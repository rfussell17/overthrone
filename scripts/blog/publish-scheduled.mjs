#!/usr/bin/env node
// Moves scheduled posts whose publish date has arrived from scheduled/blog/<slug>/ to src/app/blog/<slug>/.
// Run by .github/workflows/publish-scheduled-posts.yml every day. Safe to run by hand:
//   node scripts/blog/publish-scheduled.mjs            (publish what is due)
//   node scripts/blog/publish-scheduled.mjs --dry-run  (only list what is due)
// Dates are compared in Edmonton time (America/Edmonton), the agency's time zone.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const scheduledDir = path.join(root, 'scheduled/blog')
const blogDir = path.join(root, 'src/app/blog')
const dryRun = process.argv.includes('--dry-run')

const today = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'America/Edmonton',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
}).format(new Date())

if (!fs.existsSync(scheduledDir)) {
  console.log('No scheduled/blog folder. Nothing to do.')
  process.exit(0)
}

const published = []
for (const slug of fs.readdirSync(scheduledDir).sort()) {
  const dir = path.join(scheduledDir, slug)
  const configPath = path.join(dir, 'publish.json')
  if (!fs.statSync(dir).isDirectory() || !fs.existsSync(configPath)) continue

  const { publishOn } = JSON.parse(fs.readFileSync(configPath, 'utf8'))
  if (!/^\d{4}-\d{2}-\d{2}$/.test(publishOn ?? '')) {
    console.error(`${slug}: publish.json needs "publishOn": "YYYY-MM-DD". Skipped.`)
    continue
  }
  if (publishOn > today) {
    console.log(`${slug}: waits until ${publishOn}.`)
    continue
  }

  const page = path.join(dir, 'page.tsx')
  const source = fs.readFileSync(page, 'utf8')
  // The post's visible date must match the day it goes live.
  if (!source.includes(`date: '${publishOn}'`)) {
    console.error(`${slug}: postMeta.date does not match publishOn ${publishOn}. Skipped so the dates stay honest.`)
    continue
  }
  const target = path.join(blogDir, slug)
  if (fs.existsSync(target)) {
    console.error(`${slug}: src/app/blog/${slug} already exists. Never reuse a slug. Skipped.`)
    continue
  }

  console.log(`${slug}: publishing (due ${publishOn}).`)
  if (!dryRun) {
    fs.mkdirSync(target, { recursive: true })
    for (const file of fs.readdirSync(dir)) {
      if (file === 'publish.json') continue
      fs.copyFileSync(path.join(dir, file), path.join(target, file))
    }
    // Keep a record of what was published and when, instead of deleting the scheduled folder's history.
    const log = path.join(root, 'scheduled/published.log')
    fs.appendFileSync(log, `${today}\t${slug}\tpublishOn ${publishOn}\n`)
    fs.rmSync(dir, { recursive: true })
  }
  published.push(slug)
}

if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `published=${published.join(' ')}\n`)
console.log(published.length ? `Published: ${published.join(', ')}` : 'Nothing due today.')
