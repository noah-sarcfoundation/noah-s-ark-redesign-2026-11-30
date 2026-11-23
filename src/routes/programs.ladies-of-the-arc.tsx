import { createFileRoute } from "@tanstack/react-router";

import gathering from "@/assets/ladies-gathering.webp.asset.json";
import embrace from "@/assets/updated-ladies-embrace.webp.asset.json";
import creating from "@/assets/updated-ladies-creating.webp.asset.json";
import circle from "@/assets/ladies-circle.webp.asset.json";
import empowering from "@/assets/updated-team-hero.webp.asset.json";
import { PhotoCarousel } from "@/components/photo-carousel";
import { ProgramPage, StorySection } from "@/components/program-page";

const photos = [
  { src: gathering.url, alt: "Ladies of the Arc members holding up their artwork together", width: 1800, height: 1165 },
  { src: embrace.url, alt: "Cecilia Rodhe embracing a Ladies of the Arc participant holding her artwork", width: 2000, height: 1308 },
  { src: creating.url, alt: "Cecilia Rodhe supporting a Ladies of the Arc participant at a canvas", width: 2000, height: 1308 },
  { src: empowering.url, alt: "Women in matching yellow shirts standing in front of an Empowering mural", width: 2000, height: 1308 },
  { src: circle.url, alt: "A group of mothers seated together showing their art pieces", width: 1800, height: 1350 },
];

export const Route = createFileRoute("/programs/ladies-of-the-arc")({ head: () => ({ meta: [{ title: "Ladies of the Arc | Noah’s Arc Foundation" }, { name: "description", content: "Mothers who have lost children to gun violence honor their children and lift one another up through art and shared experience." }, { property: "og:title", content: "Ladies of the Arc | Noah’s Arc Foundation" }, { property: "og:description", content: "Expression, empowerment & strength in community." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/programs/ladies-of-the-arc" }] }), component: Page });

function Page() {
  return (
    <ProgramPage eyebrow="Community empowerment" title="Ladies of the Arc" intro="Where loss becomes art, and grief becomes community. A healing space for those who have lost loved ones to gun violence." image={gathering.url} imageAlt="Ladies of the Arc members holding up their artwork">
      <StorySection label="The collective" title="Expression, empowerment & strength in community.">
        <p>The Ladies of the Arc brings together mothers who have lost children to gun violence: to honor their children, express what they carry, and lift one another up through art and shared experience.</p>
        <p>Founded by Cecilia Rodhe, the program centers mothers’ voices and honors that every woman’s journey is her own. Through creativity, storytelling and connection, the Ladies build a community grounded in compassion, understanding, and care.</p>
      </StorySection>
      <StorySection label="The approach" title="Share. Reflect. Heal.">
        <p>Expressive arts workshops make room for feelings that are hard to put into words. Shared reflection, nature retreats and time together create space for remembrance, connection, and moments of joy alongside grief.</p>
        <p>Peer support groups, group art therapy and access to individual art therapy offer added support as mothers navigate loss and everyday life.</p>
      </StorySection>
      <section className="bg-gold px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">The cohort experience</h2>
          <ul className="mt-10 grid gap-px bg-ink md:grid-cols-3">
            {[["A 10-month cohort", "the Ladies gather regularly to create, learn and deepen their bonds."], ["Facilitator training", "participants can train to lead Expression From the Inside™ workshops, using their experience to support others through expressive arts."], ["Holistic support", "expressive arts, peer support, group therapy and access to individual therapy, all in one community."]].map(([t, c]) => <li key={t} className="bg-gold p-7 text-lg leading-relaxed lg:p-9"><strong className="font-display text-xl">{t}:</strong> {c}</li>)}
          </ul>
        </div>
      </section>
      <StorySection label="Looking ahead" title="A circle that keeps growing">
        <p>By sharing their voices and carrying this work to others, the Ladies build connection across generations and widen the circle of support in their communities.</p>
      </StorySection>
      <PhotoCarousel label="The Ladies together" photos={photos} />
    </ProgramPage>
  );
}
