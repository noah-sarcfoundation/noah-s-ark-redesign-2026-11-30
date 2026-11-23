import { createFileRoute } from "@tanstack/react-router";

import teaching from "@/assets/client-expression-hero.webp.asset.json";
import girls from "@/assets/expression-cecilia-girls.webp.asset.json";
import table from "@/assets/expression-table.webp.asset.json";
import studio from "@/assets/client-expression-sculpting.webp.asset.json";
import classroom from "@/assets/updated-expression-1.webp.asset.json";
import workshop from "@/assets/updated-expression-3.webp.asset.json";
import joy from "@/assets/updated-expression-2.webp.asset.json";
import mentor from "@/assets/expression-mentor.webp.asset.json";
import drawing from "@/assets/expression-drawing.webp.asset.json";
import family from "@/assets/updated-expression-4.webp.asset.json";
import sculpting from "@/assets/expression-sculpting.webp.asset.json";
import sculpting2 from "@/assets/expression-sculpting-2.webp.asset.json";
import { PhotoCarousel } from "@/components/photo-carousel";
import { ProgramPage, StorySection } from "@/components/program-page";

const photos = [
  { src: teaching.url, alt: "Cecilia Rodhe leading young women in an art workshop around a table", width: 1800, height: 1200 },
  { src: classroom.url, alt: "Cecilia Rodhe guiding children at classroom art tables", width: 2000, height: 1308 },
  { src: joy.url, alt: "A young participant wearing yellow glasses during an art workshop", width: 1294, height: 2000 },
  { src: sculpting.url, alt: "Joakim Noah with young people shaping sculptures at a long table", width: 1800, height: 1196 },
  { src: mentor.url, alt: "An instructor kneeling beside a young boy to help with his artwork", width: 1201, height: 1800 },
  { src: table.url, alt: "Youth and adults drawing together around a large table", width: 1800, height: 1200 },
  { src: family.url, alt: "An adult helping a young child with an art project", width: 1294, height: 2000 },
  { src: drawing.url, alt: "A young person drawing with oil pastels", width: 1350, height: 1800 },
  { src: studio.url, alt: "Cecilia Rodhe smiling beside a participant creating a clay sculpture", width: 2000, height: 1328 },
  { src: sculpting2.url, alt: "Teens in matching shirts sculpting clay at a workshop", width: 1800, height: 1196 },
  { src: workshop.url, alt: "Young participants creating together in a classroom workshop", width: 1294, height: 2000 },
  { src: girls.url, alt: "Cecilia Rodhe smiling with three young girls", width: 1800, height: 1200 },
];

export const Route = createFileRoute("/programs/expression")({ head: () => ({ meta: [{ title: "Expression from the Inside™ | Noah’s Arc Foundation" }, { name: "description", content: "A trauma-informed expressive arts curriculum giving youth, families and mothers space to explore emotions, discover strengths and connect." }, { property: "og:title", content: "Expression from the Inside™ | Noah’s Arc Foundation" }, { property: "og:description", content: "Finding your voice through art." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/programs/expression" }] }), component: Page });

function Page() {
  return (
    <ProgramPage eyebrow="Expressive art" title="Expression from the Inside™" intro="A trauma-informed expressive arts program nurturing self-expression, connection, and healing—helping participants explore their experiences and discover their own strengths." image={teaching.url} imageAlt="Cecilia Rodhe leading an art workshop">
      <StorySection label="The program" title="Finding your voice through art">
        <p>Expression From the Inside™ gives youth, families and mothers a space to explore their emotions, discover their strengths and connect with one another through art.</p>
        <p>Created by Noah’s Arc Foundation co-founder Cecilia Rodhe and inspired by her own journey as an artist, this trauma-informed expressive arts curriculum helps participants express what can be hard to put into words.</p>
      </StorySection>
      <StorySection label="The approach" title="Create. Reflect. Connect.">
        <p>Guided art-making explores themes like courage, freedom and gratitude, helping participants understand themselves and each other more deeply. The focus is on the process, not the product. Everyone explores, shares and engages at their own pace.</p>
        <p>Small groups make room for real conversation and personal attention, as participants build coping skills, recognize their strengths and form meaningful connections.</p>
      </StorySection>
      <section className="bg-gold px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">The workshop experience</h2>
          <ul className="mt-10 grid gap-px bg-ink md:grid-cols-3">
            {["10 sessions pairing hands-on creative activities with shared reflection", "Led by certified art instructors", "Limited to 20 participants, so every person’s expression gets time and care"].map((t) => <li key={t} className="bg-gold p-7 text-lg leading-relaxed lg:p-9">{t}</li>)}
          </ul>
        </div>
      </section>
      <StorySection label="Our belief" title="Every voice has value">
        <p>At its heart, Expression From the Inside™ is about making room for what lives within, and discovering that your voice matters.</p>
      </StorySection>
      <PhotoCarousel label="Inside the workshops" photos={photos} />
    </ProgramPage>
  );
}
