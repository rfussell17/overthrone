import { BlogPost } from '@/components/blog-post'
import { createMetadata, type Faq, type PostMeta } from '@/lib/post-metadata'
import Link from 'next/link'

/*
 * DRAFT article (content queue #2), awaiting Quinn's approval. Scheduled: see publish.json beside this file.
 * Search target: "music marketing" and "music marketing strategy" (Keyword Owner Map). Pillar post: links every
 * owner page with its exact keyword. CTA and owner page: /services.
 * Platform facts come from Spotify for Artists and Instagram (linked in the text). Overthrone claims used: two
 * levers (ads + organic), weekly reports, no guaranteed streams, up to 100 Trial Reels a month (Quinn, Dec 2026).
 * CLIENT: byline assumed Quinn McGraw (Open Question 17).
 */
const slug = 'music-marketing-guide'

export const postMeta: PostMeta = {
  title: 'Music Marketing: A Complete Guide for Heavy and Alternative Bands',
  description:
    'How music marketing works for heavy and alternative bands: one goal at a time, ads and organic content together, releases, Spotify, and what to measure.',
  date: '2027-02-03',
  category: 'Strategy',
  author: 'Quinn McGraw',
  keywords: [
    'music marketing',
    'music marketing strategy',
    'how to market your music',
    'music marketing for bands',
    'metal band marketing',
  ],
}

export const metadata = createMetadata(slug, postMeta)

export const faqs: Faq[] = [
  {
    question: 'What is music marketing?',
    answer:
      'Music marketing is everything that gets your music in front of people who will like it and turns them into fans who keep listening, follow you, join your list and come to shows. For most bands today that means paid ads and social media content working together.',
  },
  {
    question: 'Where should a band start with music marketing?',
    answer:
      'With one goal and one release. Pick the single result that matters most right now, such as listeners on a new single, and build everything for the next few weeks around it.',
  },
  {
    question: 'Do I need ads, or is organic content enough?',
    answer:
      'Organic content can find fans on its own, and lately it often does. Ads add reach you control. They work best together: ads bring new people in, and a profile full of good content gives them a reason to stay.',
  },
  {
    question: 'Can anyone guarantee streams?',
    answer:
      'No honest marketer can. Spotify says paid services that guarantee streams break its terms and can get your music removed. Look for people who report what they spent and what it produced.',
  },
  {
    question: 'How do I get on Spotify playlists?',
    answer:
      'Pitch unreleased songs to Spotify editors through Spotify for Artists. If you pitch at least 7 days before release, Spotify adds the song to your followers’ Release Radar. Pitching does not guarantee editorial playlists.',
  },
  {
    question: 'When should a band hire a music marketing agency?',
    answer:
      'When the work is taking time away from the music, or when you are spending money on ads without knowing what it produces. A good agency sets one goal, runs the work and reports the numbers.',
  },
]

export default function MusicMarketingGuidePage() {
  return (
    <BlogPost
      slug={slug}
      post={postMeta}
      faqs={faqs}
      subtitle="Heavy music has the most loyal fans there are. Music marketing is how you find more of them, and keep them."
      readTime="9 min read"
      tldr="Music marketing is how a band gets its music in front of people who will like it, then turns them into fans who stream, follow, sign up and buy tickets. For heavy and alternative bands it works best as two levers pulled together: paid ads for reach and organic content that gives new listeners a reason to stay."
      tldrPoints={[
        'Set one goal at a time: listeners, followers, sign-ups or tickets.',
        'Pull two levers together: paid ads and organic content.',
        'Build each push around a release, and pitch it to Spotify at least 7 days early.',
        'Measure where the result happens: Spotify for Artists, Instagram insights, your list, your ticket page.',
        'Never pay for guaranteed streams.',
      ]}
      ctaTitle="Want a plan for your next release?"
      ctaSub="Ads and organic content, run together, with weekly reports on what was spent and what it produced. See how we work."
      ctaHref="/services"
      ctaLabel="See our music marketing services"
      keepReading={[
        { href: '/services', label: 'Music marketing services' },
        { href: '/blog/instagram-trial-reels-for-musicians', label: 'Instagram Trial Reels for musicians' },
        { href: '/blog/meta-ads-for-metal-bands', label: 'Meta Ads for Metal Bands: A Practical Guide' },
      ]}
    >
      <p>
        Most music marketing advice is written for pop. Heavy and alternative music works differently. The audience is
        smaller, more loyal and very specific about what it likes. A fan of one band can usually name ten more, and that
        is good news: it makes your next fans easier to find than you might think.
      </p>
      <p>
        This guide covers the whole picture: what to aim for, the two levers that do the work, how to plan around a
        release, what to measure, and what to avoid.
      </p>

      <h2 id="what-is-music-marketing">What is music marketing?</h2>
      <p>
        Music marketing is getting your music in front of people who will like it, then giving them a reason to stay.
        The first part is reach: a song, a video or a show reaching someone who has never heard of you. The second part
        is conversion: that person following, saving the song, joining your mailing list or buying a ticket. Most bands
        are good at one and neglect the other.
      </p>

      <h2 id="one-goal">What should your music marketing goal be?</h2>
      <p>
        One thing at a time. Listeners, followers, sign-ups and tickets each need a different setup, a different
        destination and a different measure of success. Trying to grow all four at once usually grows none of them.
      </p>
      <ul>
        <li>
          <strong>Listeners:</strong> send people to the song on Spotify and judge it in Spotify for Artists.
        </li>
        <li>
          <strong>Followers:</strong> keep people on Instagram and judge it in your insights.
        </li>
        <li>
          <strong>Sign-ups:</strong> send people to one sign-up page. A mailing list is the audience you own.
        </li>
        <li>
          <strong>Tickets:</strong> show the ad only near the venue and send people straight to that date.
        </li>
      </ul>

      <h2 id="two-levers">What are the two levers of music marketing?</h2>
      <p>
        Paid ads and organic content. Ads put your music in front of people who have never heard it, on purpose, with a
        budget. Organic content finds fans on its own as well, and lately it often finds more than ads do. Each makes
        the other work harder: an ad that sends someone to a dead profile wastes the click, and great content that
        nobody sees grows slowly. Pull both at the same time.
      </p>

      <h3>Lever one: paid ads</h3>
      <p>
        For most bands, that means Instagram and Facebook ads, plus YouTube ads for video. Their strength is targeting:
        you can show a song to fans of the bands you sound like. Our guide to{' '}
        <Link href="/blog/meta-ads-for-metal-bands">Meta ads for metal bands</Link> covers the setup in detail, and our
        page on <Link href="/digital-marketing">Facebook ads for musicians</Link> explains how we run them.
      </p>

      <h3>Lever two: organic content</h3>
      <p>
        Reels, posts, stories and the replies that build a community. Instagram&apos;s{' '}
        <a href="https://creators.instagram.com/blog/instagram-trial-reels" rel="noopener">
          Trial Reels
        </a>{' '}
        let you test a reel with non-followers before your followers ever see it, which takes much of the risk out of
        trying new ideas. We test up to 100 Trial Reels a month for the bands we work with. For more, read{' '}
        <Link href="/blog/instagram-trial-reels-for-musicians">our guide to Trial Reels for musicians</Link>.
      </p>

      <h2 id="release-plan">How do you plan marketing around a release?</h2>
      <p>Work back from release day. A simple plan for a single looks like this:</p>
      <ol>
        <li>
          <strong>Four to six weeks out:</strong> pick the goal, shoot content in one go, and choose the strongest
          moments of the song.
        </li>
        <li>
          <strong>At least a week out:</strong> pitch the song to Spotify&apos;s editors in Spotify for Artists.{' '}
          <a
            href="https://support.spotify.com/us/artists/article/pitching-music-and-videos-to-playlist-editors/"
            rel="noopener"
          >
            Spotify says
          </a>{' '}
          that if you pitch at least 7 days before release, it adds the song to your followers&apos; Release Radar.
          Pitching does not guarantee editorial playlists.
        </li>
        <li>
          <strong>Release week:</strong> post the best clips, start the ads, and point everything at one destination.
        </li>
        <li>
          <strong>The weeks after:</strong> keep the ads running steadily, keep testing content, and move budget toward
          what works.
        </li>
      </ol>

      <h2 id="what-to-measure">What should you measure?</h2>
      <p>
        Measure where the result happens, not just in the ad dashboard. Meta can tell you about clicks, but it cannot
        see inside Spotify. Check listeners, saves and followers in Spotify for Artists, followers and reach in
        Instagram insights, sign-ups in your mailing list tool and sales on your ticket page. Saves and follows usually
        matter more than raw plays, because they show someone wants to hear more.
      </p>
      <p>
        If someone runs your marketing for you, they should report the same way. We send a report every week of a
        campaign showing what was spent and what it produced.
      </p>

      <h2 id="what-to-avoid">What should bands avoid?</h2>
      <ul>
        <li>
          <strong>Guaranteed streams.</strong>{' '}
          <a
            href="https://support.spotify.com/us/artists/article/third-party-services-that-guarantee-streams/"
            rel="noopener"
          >
            Spotify says
          </a>{' '}
          paid services that guarantee streams break its terms, and using them can get your music removed, royalties
          withheld and stream counts corrected.
        </li>
        <li>
          <strong>Boosting posts with no goal.</strong> A boost collects likes. It rarely produces listeners.
        </li>
        <li>
          <strong>Targeting everyone who likes the genre.</strong> Fans of the biggest bands are not automatically fans
          of yours.
        </li>
        <li>
          <strong>Stopping after a weekend.</strong> Ads and algorithms need weeks, not days.
        </li>
      </ul>

      <h2 id="diy-or-agency">Should you do it yourself or hire a music marketing agency?</h2>
      <p>
        Plenty of bands run their own marketing, and everything in this guide can be done yourself. The cost is time:
        shooting, posting, building audiences, testing and reading the numbers every week. A{' '}
        <Link href="/">music marketing agency</Link> makes sense when that time is better spent on the music, or when ad
        money is going out without a clear picture of what it brings back.
      </p>
      <p>
        If you do hire someone, ask what single goal they will set, how they will report, and whether they promise
        streams. If they promise streams, walk away. Our own <Link href="/services">music marketing services</Link>{' '}
        cover both levers: <Link href="/digital-marketing/meta-ads">Meta ads for musicians</Link> and{' '}
        <Link href="/social-media">social media management for musicians</Link>.
      </p>
    </BlogPost>
  )
}
