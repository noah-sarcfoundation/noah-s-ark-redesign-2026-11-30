import { createFileRoute } from "@tanstack/react-router";

import girlsImage from "@/assets/girls-league-story.jpg";
import ladiesImage from "@/assets/lotta-cohort.jpg";
import dropImage from "@/assets/founders.jpg";
import { PageIntro, PageShell } from "@/components/site-shell";

const stories = [
  { category: "Impact Stories", title: "Ladies of the Arc: Cohort 3", excerpt: "A forthcoming story about connection, remembrance, and healing through expressive art.", image: ladiesImage, alt: "Women creating art together in a community studio" },
  { category: "Program Updates", title: "Girls League: More Than a Game", excerpt: "A forthcoming update from the court about confidence, community, and pathways for young people.", image: girlsImage, alt: "Young women gathering in a basketball huddle" },
  { category: "News", title: "Rock Your Drop", excerpt: "A forthcoming look at the Drop and the movement behind this wearable symbol of positive change.", image: dropImage, alt: "Noah’s Arc Foundation founders in an art-filled space" },
];

export const Route = createFileRoute("/blog")({
  head: () => ({ meta: [
    { title: "Stories & Updates | Noah’s Arc Foundation" },
    { name: "description", content: "Program updates, impact stories, and news from Noah’s Arc Foundation." },
    { property: "og:title", content: "Stories & Updates | Noah’s Arc Foundation" },
    { property: "og:description", content: "Follow the people, programs, and community moments shaping Noah’s Arc Foundation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/blog" }] }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <PageShell>
      <PageIntro label="The Blog" title="Stories from the Arc." copy="Program updates, impact stories, and organizational news from the people creating positive change through art and sports." />
      <section className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-10 md:grid-cols-3">
          {stories.map((story) => (
            <article key={story.title} className="border-t-4 border-ink pt-4">
              <img src={story.image} alt={story.alt} width={1408} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover" />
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
