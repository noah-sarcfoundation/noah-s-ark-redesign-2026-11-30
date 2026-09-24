import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, PageShell } from "@/components/site-shell";

export const Route = createFileRoute("/rock-your-drop")({
  head: () => ({ meta: [
    { title: "Rock Your Drop | Noah’s Arc Foundation" },
    { name: "description", content: "Rock Your Drop product details from Noah’s Arc Foundation." },
    { property: "og:title", content: "Rock Your Drop | Noah’s Arc Foundation" },
    { property: "og:description", content: "Wear the Drop as a symbol of positive change." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: RockYourDropPage,
});

function RockYourDropPage() {
  return (
    <PageShell>
      <PageIntro label="Rock Your Drop" title="A symbol of positive change." copy="The updated product story is being prepared around the approved Joakim portrait, centered gold-plated Drop photography, and confirmed Illinois shipping terms." />
      <section className="bg-gold">
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-20">
          <p className="max-w-[38ch] font-display text-[clamp(1.7rem,4vw,3rem)] leading-tight">Product photos and shipping language will appear here after final confirmation.</p>
        </div>
      </section>
    </PageShell>
  );
}
