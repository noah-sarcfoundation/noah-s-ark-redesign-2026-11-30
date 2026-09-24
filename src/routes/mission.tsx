import { createFileRoute, Link } from "@tanstack/react-router";

import missionImage from "@/assets/noahs-arc-hero.jpg";
import { PageIntro, PageShell } from "@/components/site-shell";

export const Route = createFileRoute("/mission")({
  head: () => ({
    meta: [
      { title: "Our Mission | Noah’s Arc Foundation" },
      { name: "description", content: "Learn how Noah’s Arc Foundation inspires Chicago communities through art and sports." },
      { property: "og:title", content: "Our Mission | Noah’s Arc Foundation" },
      { property: "og:description", content: "Art and sports help young people find their voice, build resilience, and create positive change." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/mission" }],
  }),
  component: MissionPage,
});

function MissionPage() {
  return (
    <PageShell>
      <PageIntro label="About / Mission" title="Every child carries a spark." copy="Founded in 2010 by Joakim Noah and his mother, Cecilia Rodhe, Noah’s Arc Foundation works to inspire and lift up communities through art and sports programming." />
      <img src={missionImage} alt="Young people building community through basketball" width={1920} height={1088} className="h-[48vh] min-h-[360px] w-full object-cover" />
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 lg:grid-cols-2 lg:px-10 lg:py-28">
        <div><p className="section-label">Mission</p><h2 className="mt-5 max-w-[19ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">Opportunity becomes awareness. Awareness becomes impact.</h2></div>
        <div className="space-y-5 text-lg leading-relaxed text-ink/70"><p>Noah’s Arc Foundation provides diverse opportunities for kids to become more aware and conscious of their ability to make a positive impact on themselves and their community.</p><p>Through creative expression and athletic discipline, young people build confidence, strengthen resilience, and ignite the passions that already live within them.</p><p>The foundation meets youth and mothers impacted by violence exactly where they are—not with judgment, but with possibility.</p></div>
      </section>
      <section className="bg-gold px-5 py-20 lg:px-10 lg:py-28"><div className="mx-auto max-w-[1440px]"><p className="section-label text-ink/60">Our pillars</p><div className="mt-8 grid gap-px bg-ink sm:grid-cols-2"><div className="bg-gold p-8 lg:p-12"><h2 className="font-display text-4xl">ART</h2><p className="mt-4 max-w-[45ch] text-lg leading-relaxed text-ink/70">A safe space to express, process experience, and find a voice.</p></div><div className="bg-gold p-8 lg:p-12"><h2 className="font-display text-4xl">SPORT</h2><p className="mt-4 max-w-[45ch] text-lg leading-relaxed text-ink/70">A place to cultivate discipline, teamwork, confidence, and self-belief.</p></div></div><Link to="/programs" className="mt-10 inline-flex border-2 border-ink px-7 py-3 font-display transition-colors hover:bg-ink hover:text-paper">Explore our programs</Link></div></section>
    </PageShell>
  );
}