import { createFileRoute } from "@tanstack/react-router";

import expressionImage from "@/assets/updated-cecilia-founder.webp.asset.json";
import heroImage from "@/assets/updated-home-joakim.webp.asset.json";
import cecilia from "@/assets/expression-cecilia-girls.webp.asset.json";
import { PageIntro, PageShell } from "@/components/site-shell";

export const Route = createFileRoute("/founders")({
  head: () => ({ meta: [
    { title: "Our Founders | Noah’s Arc Foundation" },
    { name: "description", content: "Meet Noah’s Arc Foundation co-founders Cecilia Rodhe and Joakim Noah." },
    { property: "og:title", content: "Our Founders | Noah’s Arc Foundation" },
    { property: "og:description", content: "The artist and athlete who built a foundation around expression, connection, and positive change." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/founders" }] }),
  component: FoundersPage,
});

function FoundersPage() {
  return <PageShell>
    <PageIntro label="About / Founders" title="Two lives. One shared purpose." copy="Cecilia Rodhe and Joakim Noah founded Noah’s Arc Foundation in 2010 to help people affected by violence heal, grow, and reach their full potential." image={cecilia.url} imageAlt="Co-founder Cecilia Rodhe with three young girls at a workshop" />
    <section className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-28"><img src={expressionImage.url} alt="Cecilia Rodhe wearing a hat outdoors" width={1294} height={2000} className="aspect-[4/5] w-full object-cover lg:col-span-5" /><div className="lg:col-span-7 lg:pl-8"><p className="section-label">Co-founder / Sculptor</p><h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">Cecilia Rodhe</h2><div className="mt-7 max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink/70"><p>Cecilia is an artist and professional credentialed expressive arts consultant and educator. A sculptor for more than two decades, her work explores the strength and fragility at the center of being human.</p><p>She created Expression from the Inside™, giving participants a way to communicate what they see and feel through clay, canvas, and other forms of art.</p><p>Under Cecilia’s direction, NAF launched the Drop of Consciousness™ movement to promote peace, unity, and positive change in Chicago.</p></div></div></section>
    <section className="bg-ink text-paper"><div className="mx-auto grid max-w-[1440px] gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-28"><div className="lg:col-span-7"><p className="font-display text-xs uppercase text-gold">Co-founder / NBA legend</p><h2 className="mt-4 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-none">Joakim Noah</h2><div className="mt-7 max-w-[65ch] space-y-5 text-lg leading-relaxed text-paper/70"><p>A two-time NBA All-Star, first-team All-NBA center, and Defensive Player of the Year, Joakim played 13 seasons in the NBA—nine with the Chicago Bulls.</p><p>He received the J. Walter Kennedy Citizenship Award in 2015 for outstanding service and dedication to the community. After retiring in 2021, he became a Chicago Bulls community ambassador.</p><p>With Cecilia, Joakim built NAF to reach youth and people affected by violence through engaging activities that promote healing and possibility.</p></div></div><img src={heroImage.url} alt="Joakim Noah holding a basketball" width={1294} height={2000} className="aspect-[4/5] w-full object-cover lg:col-span-5" /></div></section>
  </PageShell>;
}