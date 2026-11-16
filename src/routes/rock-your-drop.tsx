import { createFileRoute } from "@tanstack/react-router";

import gold from "@/assets/gold-drop.asset.json";
import rhodium from "@/assets/rhodium-drop.asset.json";
import rose from "@/assets/rose-gold-drop.asset.json";
import silver from "@/assets/silver-drop.asset.json";
import foundersImage from "@/assets/founders.jpg";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-shell";

const shop = "https://noahsarcfoundation.org";
const drops = [
  { name: "Sterling Silver", price: "$99", image: silver.url, href: `${shop}/product/sterling-silver-drop/` },
  { name: "Rhodium", price: "$40", image: rhodium.url, href: `${shop}/product/rhodium-drop/` },
  { name: "Rose Gold Plated", price: "$75", image: rose.url, href: `${shop}/product/knitted-teddy/` },
  { name: "Gold-Plated", price: "$55", image: gold.url, href: `${shop}/product/gold-plated/` },
];

export const Route = createFileRoute("/rock-your-drop")({
  head: () => ({ meta: [
    { title: "Rock Your Drop | Noah’s Arc Foundation" }, { name: "description", content: "Take the pledge and wear the Drop of Consciousness™ as a symbol of peace and positive change." },
    { property: "og:title", content: "Rock Your Drop | Noah’s Arc Foundation" }, { property: "og:description", content: "Pledge to help end gun violence, take responsibility for positive change, and spread the message." },
    { property: "og:type", content: "product" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/rock-your-drop" }] }), component: RockYourDropPage,
});

function RockYourDropPage() { return <PageShell>
  <section className="grid min-h-[680px] bg-gold lg:grid-cols-2"><div className="flex items-end px-5 py-16 lg:px-10 lg:py-20"><div><p className="font-display text-xs uppercase text-ink/60">A movement for peace</p><h1 className="mt-5 max-w-[10ch] font-display text-[clamp(3.5rem,8vw,7rem)] leading-[0.9]">Rock Your Drop.</h1><p className="mt-6 max-w-[40ch] text-xl leading-relaxed text-ink/70">It’s about consciousness. It’s about positive change.</p></div></div><img src={foundersImage} alt="Noah’s Arc Foundation leaders in a community art space" className="h-full min-h-[430px] w-full object-cover" /></section>
  <section className="bg-ink px-5 py-20 text-paper lg:px-10 lg:py-28"><div className="mx-auto grid max-w-[1440px] gap-12 lg:grid-cols-12"><div className="lg:col-span-5"><p className="font-display text-xs uppercase text-gold">Take the pledge</p><h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-none">When you Rock Your Drop, you…</h2></div><ol className="divide-y divide-paper/15 border-y border-paper/15 lg:col-span-7">{["Pledge to help end gun violence","Take responsibility for positive change","Commit to spreading this message"].map((item,i)=><li key={item} className="flex gap-5 py-6 text-xl"><span className="font-display text-gold">0{i+1}</span>{item}</li>)}</ol></div></section>
  <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-28"><div className="lg:col-span-7"><p className="section-label">About the Drop</p><h2 className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">It started with a sculpture.</h2><div className="mt-6 max-w-[65ch] space-y-5 text-lg leading-relaxed text-ink/70"><p>It started with a sculpture. Artist and Noah’s Arc Foundation co-founder Cecilia Rodhe created the Drop of Consciousness™, a teardrop with a scarred surface that carries the pain of losing someone to violence, cast in precious metal that stands for the strength to rise above it.</p><p>In 2014, Noah’s Arc Foundation launched #ChicagoStandUp, a series of PSAs urging Chicagoans to put down the guns and stand up for peace. A year later, Joakim Noah and Cecilia turned the Drop into a movement. Rock Your Drop launched in 2015, inviting people to wear the Drop as a signal and a personal pledge to be part of positive change. Proceeds from drop sales fund Noah’s Arc Foundation programs for youth and mothers.</p><p>Today, the Drop remains a reminder to carry both our pain and our strength, it demonstrates our healing and empowerment.</p><p className="font-display text-2xl leading-tight text-ink">Wear the Drop. Make the pledge. Stand up for Chicago.</p></div></div><img src={gold.url} alt="Gold-Plated Drop of Consciousness pendant" className="mx-auto aspect-square w-full max-w-md object-contain lg:col-span-5" /></section>
  <section className="bg-paper px-5 pb-20 lg:px-10 lg:pb-28"><div className="mx-auto max-w-[1440px]"><h2 className="font-display text-[clamp(2.2rem,5vw,4rem)]">Join the movement.</h2><div className="mt-10 grid gap-px bg-ink sm:grid-cols-2 lg:grid-cols-4">{drops.map(drop=><article key={drop.name} className="bg-paper p-5"><img src={drop.image} alt={`${drop.name} Drop of Consciousness pendant`} className="aspect-square w-full object-contain" /><p className="mt-5 font-display text-xl">{drop.name}</p><p className="mt-1 text-lg text-ink/60">{drop.price}</p><Button asChild className="mt-5 h-11 w-full rounded-none bg-urgent font-display text-paper shadow-none hover:bg-ink"><a href={drop.href}>View in shop</a></Button></article>)}</div><p className="mt-6 text-sm text-ink/60">Product availability, shipping, taxes, and final totals are confirmed on the foundation’s secure checkout.</p></div></section>
  </PageShell>; }