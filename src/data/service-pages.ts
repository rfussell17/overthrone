/*
 * Content for the service pages. ALL COPY HERE IS DRAFT, written for the site and awaiting Overthrone's approval.
 * Facts used: the service lists from the Agency Overview, Quinn's answers of 15 Nov 2026 and Quinn's v1 review
 * (Dec 2026, newest). Search targets are in the Keyword Owner Map sheet.
 * CLIENT: how ad spend is billed. The Agency Overview says "plus ad spend"; Quinn's v1 review says ad spend is
 * included in the management fee. Neither line is published until Quinn confirms (Open Questions, Conflicts log).
 */
export type ServicePage = {
  path: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  heading: string
  intro: string
  includedTitle: string
  included: { title: string; body: string; href?: string }[]
  steps?: { title: string; body: string }[]
  straightTalk?: { title: string; points: string[] }
  faqs: { q: string; a: string }[]
  related?: { label: string; href: string }[]
}

const adSteps = [
  {
    title: 'Tell us about the band',
    body: 'Fill in the inquiry form: who you are, what you need and your monthly budget.',
  },
  {
    title: 'Agree a goal',
    body: 'We settle on one thing to move first, such as followers, listeners, sign-ups or tickets.',
  },
  { title: 'Run the campaign', body: 'We build it, launch it and adjust it as the results come in.' },
  { title: 'See the numbers', body: 'You get a plain report of what was spent and what it produced.' },
]

// Quinn's own wording from his v1 review (Dec 2026), lightly trimmed. Shared by the hub and both pillars.
export const whatToExpect = {
  title: 'What to expect',
  points: [
    "We do not promise or guarantee streams. We aren't a sketchy playlist service or an agency that makes empty promises.",
    "What we promise is to deploy strategies we've seen consistently help artists scale, from emerging artists all the way to major-label ones.",
    'Individual campaigns and monthly retainers are both available, as are audits and consulting.',
  ],
}

export const digitalMarketing: ServicePage = {
  path: '/digital-marketing',
  // Owns "facebook ads for musicians" / "youtube ads for musicians" (Keyword Owner Map).
  metaTitle: 'Facebook and YouTube Ads for Musicians',
  metaDescription:
    'Meta and YouTube ad campaigns for heavy and alternative artists, run from our agency account with weekly reports on followers, listeners, sign-ups and tickets.',
  eyebrow: 'Digital Marketing',
  heading: 'Digital marketing for bands',
  intro:
    'Ad campaigns for heavy and alternative artists, run from our agency account and built around numbers you can check: followers, listeners, sign-ups and tickets.',
  includedTitle: 'What we do',
  included: [
    {
      title: 'Meta Ads',
      body: 'Instagram and Facebook campaigns for followers, listeners, mailing list sign-ups and ticket sales.',
      href: '/digital-marketing/meta-ads',
    },
    { title: 'Google Ads for YouTube', body: 'Campaigns that grow views and subscribers on your YouTube channel.' },
    {
      title: 'Audits and consulting',
      body: 'A review of your profiles, ads and content with a short list of what to fix first, or one-on-one calls if you run your own marketing.',
    },
  ],
  steps: adSteps,
  straightTalk: whatToExpect,
  faqs: [
    {
      q: 'What kind of artists do you work with?',
      a: 'Mostly heavy and alternative: metalcore, hard rock, metal, pop-punk and the music around them. If you are not sure you fit, ask.',
    },
    {
      q: 'How much does it cost?',
      a: 'It depends on the goal and the length of the campaign. Tell us your monthly budget in the inquiry form and we will say what is realistic for it. Prices are in US dollars.',
    },
    {
      q: 'Do you work with bands outside Canada?',
      a: 'Yes. We are based in Edmonton, Alberta, but most of our clients are in the United States, and we work with bands in Europe too.',
    },
    {
      q: 'Can you guarantee results?',
      a: 'No. We can show you what similar campaigns have done and report every number from yours, but we will not guarantee streams or followers.',
    },
    {
      q: 'How will I know what my ads did?',
      a: 'You get a report every week of the campaign showing the budget spent and the results it produced.',
    },
  ],
  related: [
    { label: 'Meta Ads for bands', href: '/digital-marketing/meta-ads' },
    { label: 'Social media for bands', href: '/social-media' },
    { label: 'All services', href: '/services' },
    { label: 'Case studies', href: '/case-studies' },
  ],
}

export const metaAds: ServicePage = {
  path: '/digital-marketing/meta-ads',
  metaTitle: 'Meta Ads for Musicians and Bands',
  metaDescription:
    'Instagram and Facebook ad campaigns for heavy and alternative artists. Grow followers and Spotify listeners, build your mailing list and sell tickets.',
  eyebrow: 'Digital Marketing',
  heading: 'Meta Ads for musicians',
  intro:
    'Instagram and Facebook ad campaigns for bands and artists. Each campaign has one job: more followers, more listeners, more sign-ups or more tickets sold.',
  includedTitle: 'What a campaign can do',
  included: [
    { title: 'Followers', body: 'Grow your Instagram following with people who actually like your kind of music.' },
    { title: 'Listeners', body: 'Send new listeners from Instagram and Facebook to your music on Spotify.' },
    {
      title: 'Mailing list',
      body: 'Build an email list you own, so you can reach fans without paying for it each time.',
    },
    { title: 'Ticket sales', body: 'Put your shows in front of people near each venue.' },
    { title: 'Retargeting', body: 'Follow up with people who have already watched, clicked or listened.' },
  ],
  steps: adSteps,
  straightTalk: {
    title: 'What to expect',
    points: [
      'No guaranteed streams or followers. Results depend on the music, the creative and the budget.',
      'We run the ads from our agency account and send a report every week of budget spent and results.',
      'You can check the results yourself in Spotify for Artists and your Instagram insights.',
    ],
  },
  faqs: [
    {
      q: 'What are Meta Ads?',
      a: 'Paid adverts on Instagram and Facebook, both owned by Meta. For musicians they are the most direct way to put a song, a video or a show in front of people who do not follow you yet.',
    },
    {
      q: 'Do Meta Ads work for metal and heavy music?',
      a: 'Yes. Heavy and alternative artists are most of who we work with, and ads can be aimed at fans of similar bands.',
    },
    {
      q: 'How much should I budget?',
      a: 'It depends on the goal. Tell us your monthly budget in the inquiry form and we will tell you what it can realistically do.',
    },
    {
      q: 'Can you guarantee streams?',
      a: 'No, and you should be wary of anyone who does. We report what was spent and what it produced.',
    },
    {
      q: 'Do you run YouTube ads too?',
      a: 'Yes. We run Google Ads campaigns to grow YouTube views and subscribers.',
    },
  ],
  related: [
    { label: 'All digital marketing services', href: '/digital-marketing' },
    { label: 'Case studies', href: '/case-studies' },
  ],
}

const socialSteps = [
  {
    title: 'Tell us about the band',
    body: 'Fill in the inquiry form: who you are, where you post now and your monthly budget.',
  },
  {
    title: 'Plan the content',
    body: 'We agree what to make, how often, and whether we film on site.',
  },
  {
    title: 'Test with Trial Reels',
    body: 'We test reels with people who do not follow you yet, up to 100 a month, so only what works reaches your feed.',
  },
  { title: 'Keep what works', body: 'The winners go to your main profile and shape what we make next.' },
]

export const socialMedia: ServicePage = {
  path: '/social-media',
  metaTitle: 'Social Media for Bands and Artists',
  metaDescription:
    'Organic social media for heavy and alternative artists: content strategy, up to 100 Trial Reels a month, content creation with on-site filming, and community management.',
  eyebrow: 'Social Media',
  heading: 'Social media for bands',
  intro:
    'Organic content for heavy and alternative artists. It finds new fans on its own, and gives the people your ads bring in a reason to stay.',
  includedTitle: 'What we do',
  // From Quinn's v1 review (Dec 2026): organic content, content creation and on-site filming, Trial Reels.
  included: [
    {
      title: 'Organic content strategy',
      body: 'A plan for what to post and when, so your content and your ads pull the same way.',
    },
    {
      title: 'Trial Reels',
      body: 'We test reels aggressively, up to 100 a month, with people who do not follow you yet. That shows what works without cluttering your feed or hurting your brand.',
    },
    {
      title: 'Content creation and on-site filming',
      body: 'Planning and making content, including filming on site.',
    },
    { title: 'Community management', body: 'Looking after the comments and messages so fans hear back.' },
  ],
  steps: socialSteps,
  straightTalk: whatToExpect,
  faqs: [
    {
      q: 'What are Trial Reels?',
      a: 'An Instagram feature that shows a reel to people who do not follow you before your followers see it. It is a low-risk way to test ideas with a new audience.',
    },
    {
      q: 'How many reels do you test?',
      a: 'Up to 100 a month. Testing at that volume shows quickly what earns new fans, and only the reels that work go to your main feed.',
    },
    {
      q: 'Can this run alongside an ad campaign?',
      a: 'Yes, and it usually should. Ads work better when new visitors land on a profile with something worth watching.',
    },
    {
      q: 'How much does it cost?',
      a: 'It depends on how much content you need and how often. Tell us your monthly budget in the inquiry form and we will say what is realistic.',
    },
  ],
  related: [
    { label: 'Digital marketing for bands', href: '/digital-marketing' },
    { label: 'All services', href: '/services' },
    { label: 'Case studies', href: '/case-studies' },
  ],
}
