# Content engine

How blog posts are proposed, drafted, reviewed, scheduled and published. The rule behind all of it: **the blog teaches, the site converts.** Research questions get blog posts; ready-to-buy searches belong to site pages. Every keyword has one owner page in the Keyword Owner Map, and nothing else competes for it.

## Where things live

| What                                | Where                                                |
| ----------------------------------- | ---------------------------------------------------- |
| Keyword owners                      | Keyword Owner Map sheet (Drive, 06 SEO data)         |
| Queue of post ideas, audit, run log | Content Audit & Proposals sheet (Drive, 06 SEO data) |
| Drafts for Quinn to read            | Google Doc copies in Drive, 08 Drafts                |
| Scheduled posts                     | `scheduled/blog/<slug>/page.tsx` plus `publish.json` |
| Live posts                          | `src/app/blog/<slug>/page.tsx`                       |
| Publishing history                  | `scheduled/published.log`                            |

## Weekly cycle (Mondays)

1. Take the lowest Queue # with Status **Queued** in the Proposals tab.
2. Draft it in `scheduled/blog/<slug>/page.tsx` using `BlogPost`, with a `publish.json` that holds `publishOn`. Set `postMeta.date` to the same date.
3. Open a PR into `rebrand` (after launch: the integration branch Robin names). Never into `main`.
4. Save a Google Doc copy to 08 Drafts for Quinn.
5. Update the Proposals row (Status **In PR**, PR link, Doc link, Publish on) and add a Run log row.

## Post rules

- Open with a 40 to 60 word direct answer (the `tldr`).
- H2s are questions people actually ask.
- Cite at least two reputable sources, preferring the platform's own docs (Instagram, Meta, Spotify, YouTube, Google).
- Author box (named author from `src/data/team.ts`), published date, and an updated date when a post changes materially.
- One call to action, to the owner page for the post's topic. Link owner pages with their exact keyword as the anchor.
- A FAQ section. It is marked up as FAQPage only because it is visible.
- Verified claims only. Overthrone facts come from the Facts Master. No guaranteed results, no client figures or names without written consent, no prices until Quinn decides.
- Unverified details get a `VERIFY:` or `CLIENT:` code comment and a row in Open Questions.

## Publishing

A GitHub Action (`.github/workflows/publish-scheduled-posts.yml`) runs every day at 07:00 Edmonton time on the deploy branch (`main`). It runs `scripts/blog/publish-scheduled.mjs`, which moves every post whose `publishOn` has arrived into `src/app/blog/`, logs it, checks the site still builds and pushes. Netlify then deploys. A post only reaches `main` after its PR has been reviewed and merged, so the Action never publishes anything unreviewed.

- The script refuses a post whose `postMeta.date` differs from `publishOn`, and never reuses a slug that already exists.
- Dry run: `node scripts/blog/publish-scheduled.mjs --dry-run`.
- To publish now: run the workflow by hand from the Actions tab.
- To hold a post: change `publishOn` to a later date in a PR.

## Monthly

- Refresh the Audit tab (verdicts: Keep, Improve, Merge, Retire). Never retire a post until its content is filed elsewhere; merging means a 301 and the slug is never reused.
- Pull fresh volumes for VERIFY rows from Ahrefs.
- Every January, bump year-titled posts (title, content, `updated`).
