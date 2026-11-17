import { createFileRoute } from "@tanstack/react-router";

import donateAsset from "@/assets/client-donate-hero.webp.asset.json";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-shell";

const donateUrl = "https://noahsarcfoundation.org/donate";

export const Route = createFileRoute("/donate")({
  head: () => ({ meta: [
    { title: "Donate Now | Noah’s Arc Foundation" },
    { name: "description", content: "Support Noah’s Arc Foundation programs in expressive arts, youth sports, and community healing." },
    { property: "og:title", content: "Donate Now | Noah’s Arc Foundation" },
    { property: "og:description", content: "Help create spaces where Chicago youth and families can heal, connect, and thrive." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/donate" }] }),
  component: DonatePage,
});

function DonatePage() {
  return (
    <PageShell>
      <section className="relative isolate overflow-hidden bg-ink text-paper">
        <img src={donateAsset.url} alt="Young athletes running basketball drills together in a gym" width={2000} height={1294} className="absolute inset-0 -z-10 h-full w-full object-cover opacity-45" />
        <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
          <p className="font-display text-xs uppercase text-gold md:text-sm">Give with purpose</p>
          <h1 className="mt-5 max-w-[12ch] text-balance font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.92]">Build the next chapter.</h1>
        </div>
      </section>
      <section className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 py-16 lg:grid-cols-12 lg:gap-14 lg:px-10 lg:py-24">
        <div className="min-w-0 lg:col-span-6">
          <p className="section-label">Where your gift goes</p>
          <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-ink/75 md:text-xl">
            Your gift helps Noah’s Arc Foundation create expressive arts workshops, youth sports opportunities, and community-centered spaces where young people and families can heal, connect, and thrive.
          </p>
          <ul className="mt-8 divide-y divide-ink/15 border-y border-ink/15">
            {["Expressive arts", "Youth sports", "Community healing"].map((t, i) => <li key={t} className="flex gap-5 py-4 font-display text-lg"><span className="text-urgent">0{i + 1}</span>{t}</li>)}
          </ul>
        </div>
        {/* Reserved for the Bloomerang donation form. Replace the button below with the embed once access is provided. */}
        <div id="donation-form" className="border-2 border-ink bg-paper p-7 lg:col-span-6 lg:p-10">
          <h2 className="font-display text-3xl leading-tight">Make a gift</h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">Donations are processed securely through the foundation’s donation page.</p>
          <Button asChild className="mt-8 h-14 w-full rounded-none bg-urgent px-8 font-display text-base text-paper shadow-none hover:bg-ink sm:w-auto">
            <a href={donateUrl}>Continue to secure donation</a>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}
