import { createFileRoute } from "@tanstack/react-router";

import donateImage from "@/assets/donate-community.jpg";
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
      <section className="grid min-h-[calc(100vh-4rem)] lg:grid-cols-2">
        <div className="flex items-center bg-urgent px-5 py-16 text-paper lg:px-14">
          <div className="max-w-2xl">
            <p className="font-display text-xs uppercase text-paper/70">Give with purpose</p>
            <h1 className="mt-5 text-balance font-display text-[clamp(3.3rem,8vw,7rem)] leading-[0.92]">Build the next chapter.</h1>
            <p className="mt-7 max-w-[50ch] text-lg leading-relaxed text-paper/85 md:text-xl">
              Your gift helps Noah’s Arc Foundation create expressive arts workshops, youth sports opportunities, and community-centered spaces where young people and families can heal, connect, and thrive.
            </p>
            <Button asChild className="mt-9 h-14 rounded-none bg-paper px-8 font-display text-base text-urgent shadow-none hover:bg-ink hover:text-paper">
              <a href={donateUrl}>Continue to secure donation</a>
            </Button>
          </div>
        </div>
        <img src={donateImage} alt="Young people and mentors creating art together" width={1600} height={1008} className="h-full min-h-[460px] w-full object-cover" />
      </section>
    </PageShell>
  );
}
