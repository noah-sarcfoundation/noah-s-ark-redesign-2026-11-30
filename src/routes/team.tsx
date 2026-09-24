import { createFileRoute } from "@tanstack/react-router";

import { PageIntro, PageShell } from "@/components/site-shell";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "Our Team | Noah’s Arc Foundation" },
    { name: "description", content: "Meet the people guiding Noah’s Arc Foundation programs and community work." },
    { property: "og:title", content: "Our Team | Noah’s Arc Foundation" },
    { property: "og:description", content: "The people behind Noah’s Arc Foundation’s art, sports, and community programs." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: TeamPage,
});

function TeamPage() {
  return (
    <PageShell>
      <PageIntro label="About / Team" title="The people behind the work." copy="Our team page is being prepared with approved portraits, titles, and biographies. Check back soon to meet the people guiding NAF’s programs and partnerships." />
      <section className="bg-gold">
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-20">
          <p className="max-w-[40ch] font-display text-[clamp(1.7rem,4vw,3rem)] leading-tight">Team profiles will be published after final review.</p>
        </div>
      </section>
    </PageShell>
  );
}
