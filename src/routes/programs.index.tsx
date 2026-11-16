import { createFileRoute, Link } from "@tanstack/react-router";

import expressionAsset from "@/assets/expression-cecilia-teaching.webp.asset.json";
import heroAsset from "@/assets/programs-group-hero.webp.asset.json";
import foundersImage from "@/assets/founders.jpg";
import girlsAsset from "@/assets/girls-league-team.webp.asset.json";
import ladiesAsset from "@/assets/ladies-gathering.webp.asset.json";
import { PageIntro, PageShell } from "@/components/site-shell";

const programs = [
  { to: "/programs/expression", title: "Expression from the Inside™", label: "Expressive art", image: expressionAsset.url, copy: "A trauma-informed expressive arts program nurturing self-expression, connection, and healing—helping participants explore their experiences and discover their own strengths." },
  { to: "/rock-your-drop", title: "Rock Your Drop", label: "Positive action", image: foundersImage, copy: "A wearable pledge to help end gun violence and take responsibility for positive change." },
  { to: "/programs/ladies-of-the-arc", title: "Ladies of the Arc", label: "Community empowerment", image: ladiesAsset.url, copy: "Where loss becomes art, and grief becomes community. A healing space for those who have lost loved ones to gun violence." },
  { to: "/programs/girls-league", title: "NAF Girls League", label: "Youth sports", image: girlsAsset.url, copy: "Bringing girls together through basketball and leadership development to build confidence, discover strengths, and grow on and off the court." },
] as const;

export const Route = createFileRoute("/programs/")({
  head: () => ({ meta: [
    { title: "Our Programs | Noah’s Arc Foundation" }, { name: "description", content: "Explore Noah’s Arc Foundation art, sports, and community healing programs." },
    { property: "og:title", content: "Our Programs | Noah’s Arc Foundation" }, { property: "og:description", content: "Youth · Families · Communities — four community-centered programs." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/programs" }] }), component: ProgramsPage,
});

function ProgramsPage() { return <PageShell><PageIntro label="What we do" title="Four programs. One arc." copy="Each program creates a different path toward healing, empowerment, and positive change." /><section className="relative"><img src={heroAsset.url} alt="Program participants, coaches, and mentors gathered for a group photo on a basketball court" width={1800} height={1200} className="h-[52vh] min-h-[340px] w-full object-cover" /><p className="absolute inset-x-0 bottom-0 bg-ink/80 px-5 py-4 text-center font-display text-sm uppercase tracking-wide text-gold md:text-lg">Youth - Families - Communities</p></section><section className="bg-ink text-paper"><div className="mx-auto max-w-[1440px] divide-y divide-paper/15 px-5 lg:px-10">{programs.map((program, index) => <Link key={program.to} to={program.to} className="group grid items-center gap-7 py-10 md:grid-cols-12 md:gap-10"><div className="md:col-span-7"><p className="font-display text-xs uppercase text-gold">0{index + 1} — {program.label}</p><h2 className="mt-3 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.3rem)] leading-none">{program.title}</h2><p className="mt-4 max-w-[52ch] text-lg leading-relaxed text-paper/70">{program.copy}</p><span className="mt-6 inline-flex text-gold">Explore program →</span></div><img src={program.image} alt="" width={1800} height={1200} loading="lazy" className="aspect-[4/3] w-full object-cover md:col-span-5" /></Link>)}</div></section></PageShell>; }