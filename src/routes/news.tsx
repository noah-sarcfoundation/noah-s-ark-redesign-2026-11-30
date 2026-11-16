import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

import girlsAsset from "@/assets/news-girls-league.webp.asset.json";
import ladiesAsset from "@/assets/news-ladies-art.webp.asset.json";
import artAsset from "@/assets/news-art-table.webp.asset.json";
import newsHero from "@/assets/news-community-hero.webp.asset.json";
import { PageIntro, PageShell } from "@/components/site-shell";

const newsItems = [
  { title: "Mothers of gunshot victims find solace in art", type: "Block Club Chicago", image: ladiesAsset.url, alt: "Ladies of the Arc members holding up their artwork", href: "https://blockclubchicago.org/2025/06/03/mothers-of-gunshot-victims-find-solace-in-art-classes-led-by-joakim-noahs-mom/" },
  { title: "Art and sports workshop brings Chicago youth together", type: "Chicago Defender", image: girlsAsset.url, alt: "Girls League players on the basketball court", href: "https://chicagodefender.com/noahs-arc-foundation-and-mothers-affected-by-gun-violence-host-art-and-sports-workshop-for-chicago-youth/" },
  { title: "Art helps mothers cope with loved ones lost", type: "WGN", image: artAsset.url, alt: "Participants creating art together around a table", href: "https://wgntv.com/news/features/south-side-foundation-helps-mothers-cope-with-loved-ones-lost-through-art/" },
];

export const Route = createFileRoute("/news")({
  head: () => ({ meta: [
    { title: "News | Noah’s Arc Foundation" },
    { name: "description", content: "Read the latest program and community news from Noah’s Arc Foundation." },
    { property: "og:title", content: "News | Noah’s Arc Foundation" },
    { property: "og:description", content: "Explore visual stories and updates from Noah’s Arc Foundation programs." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/news" }] }),
  component: NewsPage,
});

function NewsPage() {
  return (
    <PageShell>
      <PageIntro label="Latest" title="News you can see." copy="Explore the programs, people, and ideas moving Noah’s Arc Foundation forward." />
      <img src={newsHero.url} alt="Young people and coaches gathered in a gym at a Noah’s Arc Foundation program" width={1800} height={1201} className="h-[48vh] min-h-[320px] w-full object-cover" />
      <section className="bg-ink text-paper">
        <div className="mx-auto grid max-w-[1440px] gap-px bg-paper/15 md:grid-cols-3">
          {newsItems.map((item) => (
            <a key={item.title} href={item.href} className="group bg-ink p-5 transition-colors hover:bg-urgent md:p-7">
              <img src={item.image} alt={item.alt} width={1408} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover grayscale-[20%] transition duration-500 group-hover:grayscale-0" />
              <p className="mt-5 font-display text-xs uppercase text-gold">{item.type}</p>
              <div className="mt-3 flex items-start justify-between gap-4">
                <h2 className="font-display text-2xl leading-tight">{item.title}</h2>
                <ArrowUpRight className="mt-1 shrink-0 text-gold" aria-hidden="true" />
              </div>
            </a>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
