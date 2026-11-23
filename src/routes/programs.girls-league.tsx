import { createFileRoute, Link } from "@tanstack/react-router";

import team from "@/assets/client-girls-group.webp.asset.json";
import drills from "@/assets/girls-league-drills.webp.asset.json";
import defense from "@/assets/girls-league-defense.webp.asset.json";
import warmup from "@/assets/girls-league-warmup.webp.asset.json";
import huddle from "@/assets/client-girls-huddle.webp.asset.json";
import joakim from "@/assets/client-girls-joakim.webp.asset.json";
import clientDrills from "@/assets/client-girls-drills.webp.asset.json";
import newWorkshop from "@/assets/updated-girls-workshop.webp.asset.json";
import newGroup from "@/assets/updated-girls-group.webp.asset.json";
import { PhotoCarousel } from "@/components/photo-carousel";
import { ProgramPage, StorySection } from "@/components/program-page";
import { Button } from "@/components/ui/button";
import { donationUrl } from "@/lib/donation";

const sections = [
  { title: "Game on", copy: "Brand new to basketball or ready to level up? There’s a spot for you. Our women coaches build skills, confidence, and teamwork through drills, scrimmages and real games, and every player gets better together." },
  { title: "Find your people", copy: "This is a place to cheer each other on, be yourself, and belong. Working toward shared goals turns teammates into friends, and friends into a team that has your back." },
  { title: "Skills for life", copy: "Off the court, girls dig into what matters: emotional well-being, healthy relationships, leadership, career exploration, and creative expression. They leave with tools for life, not just for the game." },
];

const photos = [
  { src: newWorkshop.url, alt: "Joakim Noah joining Girls League participants for a classroom activity", width: 1500, height: 2000 },
  { src: newGroup.url, alt: "Girls League participants and mentors gathered together in the gym", width: 2000, height: 1262 },
  { src: huddle.url, alt: "Girls League players joining hands in a team huddle", width: 2000, height: 1294 },
  { src: joakim.url, alt: "Joakim Noah with Girls League players and coaches in black shirts", width: 2000, height: 1294 },
  { src: clientDrills.url, alt: "Girls League players practicing floor drills on the Farragut court", width: 1755, height: 1755 },
  { src: team.url, alt: "Girls League players and coaches gathered on the court in blue shirts", width: 1800, height: 1350 },
  { src: drills.url, alt: "Players in blue shirts running a defensive drill across the gym", width: 1800, height: 1350 },
  { src: warmup.url, alt: "Girls League players warming up together on the basketball court", width: 1755, height: 1755 },
  { src: defense.url, alt: "A player in a blue shirt guarding a teammate during practice", width: 1350, height: 1800 },
];

export const Route = createFileRoute("/programs/girls-league")({ head: () => ({ meta: [{ title: "NAF Girls League | Noah’s Arc Foundation" }, { name: "description", content: "Girls ages 11–18 build skills, confidence, and friendships through basketball, leadership workshops, and women coaches and mentors." }, { property: "og:title", content: "NAF Girls League | Noah’s Arc Foundation" }, { property: "og:description", content: "Her game. Her voice. Her squad." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "canonical", href: "/programs/girls-league" }] }), component: Page });

function Page() {
  return (
    <ProgramPage eyebrow="Youth sports" title="NAF Girls League" intro="Bringing girls together through basketball and leadership development to build confidence, discover strengths, and grow on and off the court." image={huddle.url} imageAlt="Girls League players joining hands in a team huddle">
      <StorySection label="The league" title="Her game. Her voice. Her squad.">
        <p>Girls League is where girls ages 11–18 hit the court, find their strength, and build friendships that last.</p>
        <p>Through basketball, leadership workshops and a group of women coaches and mentors in their corner, girls take risks, speak up, and grow, on the court and beyond it.</p>
      </StorySection>
      <section className="bg-gold px-5 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[1440px]">
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">More than basketball</h2>
          <div className="mt-10 grid gap-px bg-ink md:grid-cols-3">
            {sections.map((s) => <div key={s.title} className="bg-gold p-7 lg:p-9"><h3 className="font-display text-2xl">{s.title}</h3><p className="mt-4 text-lg leading-relaxed text-ink/75">{s.copy}</p></div>)}
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/contact" className="inline-flex min-h-14 items-center bg-ink px-8 font-display text-paper transition-colors hover:bg-urgent">Join the League</Link>
            <Button asChild variant="outline" className="h-14 rounded-none border-2 border-ink bg-transparent px-8 font-display shadow-none hover:bg-ink hover:text-paper"><a href={donationUrl} target="_blank" rel="noopener noreferrer">Support a Player</a></Button>
          </div>
        </div>
      </section>
      <PhotoCarousel label="On the court" photos={photos} />
    </ProgramPage>
  );
}
