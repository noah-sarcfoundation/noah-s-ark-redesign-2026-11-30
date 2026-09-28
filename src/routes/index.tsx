import { createFileRoute, Link } from "@tanstack/react-router";

import expressionImage from "@/assets/expression-art.jpg";
import foundersImage from "@/assets/founders.jpg";
import girlsLeagueImage from "@/assets/girls-league.jpg";
import heroImage from "@/assets/noahs-arc-hero.jpg";
import ladiesImage from "@/assets/ladies-arc.jpg";
import { NewsletterPopup, SiteFooter, SiteHeader } from "@/components/site-shell";

const siteUrl = "https://noahsarcfoundation.org";

const programs = [
  {
    number: "01",
    label: "Youth Sports",
    title: "The Girls League",
    description:
      "The Noah’s Arc Foundation Girls League creates safe, empowering pathways for young people to thrive—on and off the court.",
    image: girlsLeagueImage,
    alt: "Young women competing on a basketball court",
    href: `${siteUrl}/portfolio-item/noahs-arc-foundation-naf-girls-league/`,
    imageFirst: false,
  },
  {
    number: "02",
    label: "Expressive Art",
    title: "Expression from the Inside™",
    description:
      "Trauma-informed expressive art workshops help Chicago youth, families, and mothers affected by violence address trauma.",
    image: expressionImage,
    alt: "Young artists painting together in a community workshop",
    href: `${siteUrl}/portfolio-item/expression-from-the-inside`,
    imageFirst: true,
  },
  {
    number: "03",
    label: "Community Healing",
    title: "Ladies of the Arc",
    description:
      "A collective of mothers who have lost children to gun violence and use art to heal, connect, and carry their stories forward.",
    image: ladiesImage,
    alt: "Mothers and young people gathered in a community arts space",
    href: `${siteUrl}/portfolio-item/the-ladies-of-the-arc/`,
    imageFirst: false,
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Noah’s Arc Foundation | Art, Sports & Community" },
      {
        name: "description",
        content:
          "Noah’s Arc Foundation inspires and lifts up Chicago communities through art, sports, and youth programming.",
      },
      { property: "og:title", content: "Noah’s Arc Foundation | Art, Sports & Community" },
      {
        property: "og:description",
        content: "Creating positive change through art and sports in Chicago communities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-paper font-body text-ink antialiased selection:bg-urgent selection:text-paper">
      <SiteHeader />

      <main id="top">
        <section className="relative flex min-h-[760px] flex-col overflow-hidden md:h-[calc(100vh-4rem)] md:min-h-[780px]">
          <img
            src={heroImage}
            alt="Young women sharing a joyful moment on a basketball court"
            width={1920}
            height={1088}
            fetchPriority="high"
            className="absolute inset-0 h-[54%] w-full object-cover object-center md:h-[68%]"
          />
          <div className="absolute inset-x-0 top-0 h-[54%] bg-ink/20 md:h-[68%]" />
          <div className="absolute inset-x-0 bottom-0 bg-paper">
            <div className="mx-auto max-w-[1440px] px-5 py-9 lg:px-10 lg:py-14">
              <p className="rise font-display text-xs uppercase text-urgent [animation-delay:100ms] md:text-sm">Chicago · Est. 2010</p>
              <h1 className="rise mt-4 max-w-[16ch] text-balance font-display text-[clamp(3rem,8vw,8.5rem)] leading-[0.92] text-ink [animation-delay:200ms]">
                Art &amp; Sports<br /><span className="text-urgent">Build</span> the Block.
              </h1>
              <div className="rise mt-7 flex flex-wrap items-center gap-3 [animation-delay:300ms]">
                <Link to="/donate" className="bg-urgent px-7 py-3.5 font-display text-sm text-paper transition-colors hover:bg-ink md:text-base">Donate Now</Link>
                <Link to="/programs" className="border-2 border-ink px-7 py-3 font-display text-sm transition-colors hover:bg-ink hover:text-paper md:text-base">Explore Programs</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4"><p className="section-label">(a) Mission</p></div>
            <div className="lg:col-span-8">
              <h2 className="max-w-[21ch] text-balance font-display text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.07]">
                Engage through art. Unite through sports. Honor the people creating change.
              </h2>
              <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/70">
                Noah’s Arc Foundation offers trauma-informed expressive art workshops and sports programming that give youth and families space for personal growth, connection, and possibility.
              </p>
            </div>
          </div>
        </section>

        <section id="programs" className="scroll-mt-16 overflow-x-clip bg-ink text-paper">
          <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
            <div className="mb-12 flex items-end justify-between lg:mb-14">
              <h2 className="text-balance font-display text-[clamp(2.5rem,6vw,5rem)] leading-none">Three Programs.<br />One Arc.</h2>
              <p className="hidden font-display text-sm uppercase text-gold md:block">(b) Programs</p>
            </div>
            <div className="divide-y divide-paper/15 border-y border-paper/15">
              {programs.map((program) => (
                <Link key={program.title} to={program.title === "The Girls League" ? "/programs/girls-league" : program.title === "Expression from the Inside™" ? "/programs/expression" : "/programs/ladies-of-the-arc"} className="program-row group grid items-center gap-7 py-10 md:grid-cols-12 md:gap-10">
                  <div className={`md:col-span-7 ${program.imageFirst ? "md:order-2" : ""}`}>
                    <p className="mb-3 font-display text-xs uppercase text-gold md:text-sm">{program.number} — {program.label}</p>
                    <h3 className="max-w-[18ch] text-balance font-display text-[clamp(1.8rem,3.5vw,2.8rem)] leading-none">{program.title}</h3>
                    <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-paper/70">{program.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 font-semibold text-gold">Discover the program <span aria-hidden="true">→</span></span>
                  </div>
                  <div className={`md:col-span-5 ${program.imageFirst ? "md:order-1" : ""}`}>
                    <img src={program.image} alt={program.alt} width={1200} height={912} loading="lazy" className="aspect-[4/3] w-full object-cover grayscale-[18%] transition duration-500 group-hover:grayscale-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="scroll-mt-16">
          <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-20 lg:grid-cols-12 lg:gap-10 lg:px-10 lg:py-28">
            <div className="lg:col-span-4"><p className="section-label">(c) Impact</p></div>
            <div className="grid border-y border-ink/15 sm:grid-cols-3 lg:col-span-8">
              <div className="impact-cell"><p className="impact-value">2010</p><p className="impact-copy">Founded in Chicago</p></div>
              <div className="impact-cell"><p className="impact-value">ART</p><p className="impact-copy">A voice for healing and expression</p></div>
              <div className="impact-cell"><p className="impact-value">SPORT</p><p className="impact-copy">A platform for unity and growth</p></div>
            </div>
          </div>
        </section>

        <section id="founders" className="scroll-mt-16 bg-gold text-ink">
          <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-20 lg:grid-cols-12 lg:px-10 lg:py-28">
            <div className="lg:col-span-7">
              <p className="mb-4 font-display text-xs uppercase text-ink/60 md:text-sm">(d) The Foundation</p>
              <h2 className="max-w-[22ch] text-balance font-display text-[clamp(1.9rem,4vw,3.1rem)] leading-[1.07]">
                Founded by Joakim Noah and Cecilia Rodhe to inspire and lift up communities.
              </h2>
              <p className="mt-6 max-w-[58ch] text-lg leading-relaxed text-ink/70">
                Since 2010, Noah’s Arc Foundation has worked alongside community-based violence interrupters, artists, families, and young people to make a positive and lasting impact.
              </p>
              <Link to="/founders" className="mt-8 inline-flex border-2 border-ink px-7 py-3 font-display text-sm transition-colors hover:bg-ink hover:text-paper">Our Story</Link>
            </div>
            <div className="lg:col-span-5">
              <img src={foundersImage} alt="Portrait representing Noah’s Arc Foundation’s founders in a community art space" width={1024} height={1024} loading="lazy" className="aspect-square w-full object-cover" />
            </div>
          </div>
        </section>

        <section id="donate" className="scroll-mt-16 bg-urgent text-paper">
          <div className="mx-auto max-w-[1440px] px-5 py-20 text-center lg:px-10 lg:py-28">
            <p className="mb-4 font-display text-xs uppercase text-paper/70 md:text-sm">(e) Take Action</p>
            <h2 className="text-balance font-display text-[clamp(2.7rem,7vw,6rem)] leading-[0.95]">Be an Agent of<br />Positive Change.</h2>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-paper/80">Help create more opportunities for young people and families to heal, connect, and thrive through art and sports.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link to="/donate" className="bg-paper px-9 py-4 font-display text-base text-urgent transition-colors hover:bg-ink hover:text-paper md:text-lg">Donate Today</Link>
              <Link to="/contact" className="border-2 border-paper px-9 py-3.5 font-display text-base transition-colors hover:bg-paper hover:text-urgent md:text-lg">Get Involved</Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <NewsletterPopup />
    </div>
  );
}