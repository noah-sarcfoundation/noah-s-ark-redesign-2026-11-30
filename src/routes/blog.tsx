import { createFileRoute } from "@tanstack/react-router";

import girlsImage from "@/assets/girls-league-story.jpg";
import ladiesImage from "@/assets/lotta-cohort.jpg";
import dropImage from "@/assets/updated-home-founders.webp.asset.json";
import heroAsset from "@/assets/blog-artists-hero.webp.asset.json";
import { PageIntro, PageShell } from "@/components/site-shell";

const stories = [
  { category: "Impact Stories", title: "Ladies of the Arc: Cohort 3", excerpt: "A forthcoming story about connection, remembrance, and healing through expressive art.", image: ladiesImage, alt: "Women creating art together in a community studio" },
  { category: "Program Updates", title: "Girls League: More Than a Game", excerpt: "A forthcoming update from the court about confidence, community, and pathways for young people.", image: girlsImage, alt: "Young women gathering in a basketball huddle" },
  { category: "News", title: "Rock Your Drop", excerpt: "A forthcoming look at the Drop and the movement behind this wearable symbol of positive change.", image: dropImage.url, alt: "Cecilia Rodhe and Joakim Noah together outdoors" },
];

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [
    { title: "From the Arc | Noah’s Arc Foundation Blog" },
    { name: "description", content: "Program updates, impact stories, and news from Noah’s Arc Foundation." },
    { property: "og:title", content: "From the Arc | Noah’s Arc Foundation Blog" },
    { property: "og:description", content: "Follow the people, programs, and community moments shaping Noah’s Arc Foundation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/blog" }] }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageShell>
      <PageIntro label="The Blog" title="From the Arc." copy="Program updates, impact stories, and organizational news from the people creating positive change through art and sports." image={heroAsset.url} imageAlt="Young artists and families holding up their artwork at a Noah’s Arc Foundation workshop" />
      <article className="mx-auto max-w-[1440px] border-b border-ink/15 px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4"><p className="section-label">Program Updates</p><p className="mt-3 font-display text-sm uppercase text-urgent"><time dateTime="2026-11">November 2026</time></p></div>
          <div className="lg:col-span-8">
            <h2 className="max-w-[20ch] text-balance font-display text-[clamp(2.2rem,4.5vw,4rem)] leading-[1.02]">Girls League Takes Over the United Center</h2>
            <div className="mt-8 max-w-[68ch] space-y-5 text-lg leading-relaxed text-ink/75">
              <p>What a night! Fifteen Girls League players headed to the United Center to watch the Chicago Bulls take on the San Antonio Spurs, and it was a real matchup from tip-off to the final buzzer.</p>
              <p>But the game was just the beginning.</p>
              <p>Before the night was over, the girls were invited into a private area to meet Noah’s Arc Foundation co-founder and Bulls legend Joakim Noah. Joakim didn’t just say hello. He gave the team a real, candid pep talk about what it takes to succeed, and his message hit home: teamwork and relationships matter, on the court and off it. The people you play beside, the trust you build and the way you show up for each other carry you further than any one player ever could.</p>
              <p>Then it was time for some fun. The girls posed for photos with Joakim, and he put them on the spot with one big question: “Who’s the strongest shooter?” The team had plenty of opinions, and plenty of confidence to back them up. And that is what the Girls League is all about – building confidence on and off the court.</p>
              <p>For some of our players, it was their first time at a Bulls game, and the first time meeting someone who has played at the highest level of the sport they love. It was an evening full of joy, new experiences and memories they’ll carry for a long time.</p>
              <p>A huge thank you to Joakim and everyone who made this night possible. Girls League, you represented with heart. We can’t wait to see what you do next!</p>
            </div>
          </div>
        </div>
      </article>
      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <h2 className="mb-10 font-display text-3xl">Coming soon</h2>
        <div className="grid gap-10 md:grid-cols-3">
          {stories.map((story) => (
            <article key={story.title} className="border-t-4 border-ink pt-4">
              <img src={story.image} alt={story.alt} width={1408} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
              <p className="mt-5 font-display text-xs uppercase text-urgent">{story.category} · Draft</p>
              <h2 className="mt-3 font-display text-2xl leading-tight">{story.title}</h2>
              <p className="mt-3 leading-relaxed text-ink/70">{story.excerpt}</p>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
