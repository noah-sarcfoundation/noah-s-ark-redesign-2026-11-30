import { createFileRoute, Link } from "@tanstack/react-router";

import expressionImage from "@/assets/expression-art.jpg";
import foundersImage from "@/assets/founders.jpg";
import girlsImage from "@/assets/girls-league.jpg";
import ladiesImage from "@/assets/ladies-arc.jpg";
import { PageIntro, PageShell } from "@/components/site-shell";

const programs = [
  { to: "/programs/expression", title: "Expression from the Inside™", label: "Expressive art", image: expressionImage, copy: "Trauma-informed workshops create space for personal and emotional exploration through art." },
  { to: "/rock-your-drop", title: "Rock Your Drop", label: "Positive action", image: foundersImage, copy: "A wearable pledge to help end gun violence and take responsibility for positive change." },
  { to: "/programs/ladies-of-the-arc", title: "Ladies of the Arc", label: "Community healing", image: ladiesImage, copy: "Mothers turn grief into collective healing, solidarity, and purpose through expressive art." },
  { to: "/programs/girls-league", title: "NAF Girls League", label: "Youth sports", image: girlsImage, copy: "Basketball, movement, and life-skills workshops build confidence, community, and leadership." },
] as const;

export const Route = createFileRoute("/programs/")({
  head: () => ({ meta: [
    { title: "Our Programs | Noah’s Arc Foundation" }, { name: "description", content: "Explore Noah’s Arc Foundation art, sports, and community healing programs." },
    { property: "og:title", content: "Our Programs | Noah’s Arc Foundation" }, { property: "og:description", content: "Unity, gratitude, awareness, and consciousness through four community-centered programs." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/programs" }] }), component: ProgramsPage,
});

function ProgramsPage() { return <PageShell><PageIntro label="What we do" title="Four programs. One arc." copy="Unity · Gratitude · Awareness · Consciousness. Each program creates a different path toward healing, confidence, and positive change." /><section className="bg-ink text-paper"><div className="mx-auto max-w-[1440px] divide-y divide-paper/15 px-5 lg:px-10">{programs.map((program, index) => <Link key={program.to} to={program.to} className="group grid items-center gap-7 py-10 md:grid-cols-12 md:gap-10"><div className="md:col-span-7"><p className="font-display text-xs uppercase text-gold">0{index + 1} — {program.label}</p><h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.3rem)] leading-none">{program.title}</h2><p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-paper/70">{program.copy}</p><span className="mt-6 inline-flex text-gold">Explore program →</span></div><img src={program.image} alt="" className="aspect-[4/3] w-full object-cover md:col-span-5" /></Link>)}</div></section></PageShell>; }