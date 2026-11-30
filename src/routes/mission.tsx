import { createFileRoute, Link } from "@tanstack/react-router";

import missionAsset from "@/assets/mission-values-hero.webp.asset.json";
import { PageShell } from "@/components/site-shell";

const values = [
  { title: "Awareness", copy: "Through art and sports, young people and families learn to name their emotions, discover their strengths and understand one another." },
  { title: "Unity", copy: "We bring people together across differences, building community through shared experience and common humanity." },
  { title: "Consciousness", copy: "We build empathy that shapes choices, because every action ripples out into families and communities." },
  { title: "Gratitude", copy: "We honor the people and moments that help us grow, including the partners and supporters who make this work possible." },
];

export const Route = createFileRoute("/mission")({
  head: () => ({
    meta: [
      { title: "Our Mission & Values | Noah’s Arc Foundation" },
      { name: "description", content: "Noah’s Arc Foundation provides diverse opportunities for kids to make a positive impact on themselves and their community through art and sports." },
      { property: "og:title", content: "Our Mission & Values | Noah’s Arc Foundation" },
      { property: "og:description", content: "Art · Sports · Healing · Empowerment. Our values: Awareness, Unity, Consciousness, Gratitude." },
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
      <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-ink text-paper lg:min-h-[640px]">
        <img src={missionAsset.url} alt="Children and two mentors in yellow shirts smiling and making peace signs in an art classroom" width={1920} height={1242} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/10" />
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 lg:px-10 lg:py-20">
          <p className="font-display text-sm uppercase text-gold md:text-lg">Art - Sports - Healing - Empowerment</p>
          <h1 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(3rem,8vw,7rem)] leading-[0.93]">Our Mission &amp; Values</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-28">
        <p className="section-label lg:col-span-4">Our Mission</p>
        <div className="space-y-6 text-lg leading-relaxed text-ink/75 lg:col-span-8">
          <p className="font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-tight text-ink">Noah's Arc Foundation™ provides diverse opportunities for kids to become more aware and conscious of their ability to make a positive impact on themselves and their community.</p>
          <p>Founded in 2010 by Joakim Noah and his mother, Cecilia Rodhe, the foundation brings together art and sports to support creative expression, confidence, resilience and self-belief.</p>
        </div>
      </section>
      <section className="bg-gold px-5 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1440px]">
          <p className="section-label text-ink/60">Our Values</p>
          <h2 className="mt-5 font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">Awareness. Unity. Consciousness. Gratitude.</h2>
          <div className="mt-10 grid gap-px bg-ink sm:grid-cols-2">
            {values.map((v) => <div key={v.title} className="bg-gold p-8 lg:p-12"><h3 className="font-display text-3xl">{v.title}</h3><p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-ink/75">{v.copy}</p></div>)}
          </div>
          <Link to="/programs" className="mt-10 inline-flex border-2 border-ink px-7 py-3 font-display transition-colors hover:bg-ink hover:text-paper">Explore our programs</Link>
        </div>
      </section>
    </PageShell>
  );
}
