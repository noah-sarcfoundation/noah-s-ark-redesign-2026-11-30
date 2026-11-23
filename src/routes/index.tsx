import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import expressionAsset from "@/assets/expression-cecilia-teaching.webp.asset.json";
import foundersImage from "@/assets/updated-home-founders.webp.asset.json";
import joakimPortrait from "@/assets/updated-home-joakim.webp.asset.json";
import girlsLeagueAsset from "@/assets/girls-league-team.webp.asset.json";
import heroAsset from "@/assets/home-hero-joakim.webp.asset.json";
import ladiesAsset from "@/assets/ladies-gathering.webp.asset.json";
import dropJoakim from "@/assets/client-drop-joakim.webp.asset.json";
import dropBoy from "@/assets/client-drop-boy.webp.asset.json";
import { Button } from "@/components/ui/button";
import { donationUrl } from "@/lib/donation";
import { NewsletterPopup, SiteFooter, SiteHeader } from "@/components/site-shell";

const siteUrl = "https://noahsarcfoundation.org";

const programs = [
  {
    number: "01",
    label: "Youth Sports",
    title: "The Girls League",
    description:
      "Bringing girls together through basketball and leadership development to build confidence, discover strengths, and grow on and off the court.",
    image: girlsLeagueAsset.url,
    alt: "Girls League players gathered on the court in matching blue shirts",
    href: `${siteUrl}/portfolio-item/noahs-arc-foundation-naf-girls-league/`,
    imageFirst: false,
  },
  {
    number: "02",
    label: "Expressive Art",
    title: "Expression from the Inside™",
    description:
      "A trauma-informed expressive arts program nurturing self-expression, connection, and healing—helping participants explore their experiences and discover their own strengths.",
    image: expressionAsset.url,
    alt: "Cecilia Rodhe guiding young participants at an art workshop table",
    href: `${siteUrl}/portfolio-item/expression-from-the-inside`,
    imageFirst: true,
  },
  {
    number: "03",
    label: "Community Empowerment",
    title: "Ladies of the Arc",
    description:
      "Where loss becomes art, and grief becomes community. A healing space for those who have lost loved ones to gun violence.",
    image: ladiesAsset.url,
    alt: "Ladies of the Arc members gathered together in a community space",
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
        <section className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-ink text-paper md:min-h-[760px]">
          <img
            src={heroAsset.url}
            alt="Joakim Noah high-fiving young players during a basketball program"
            width={1800}
            height={1196}
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center grayscale-[22%]"
          />
          <div className="absolute inset-0 bg-ink/45" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ink)_0%,transparent_72%)] opacity-80" />
          <div className="relative z-10 mx-auto flex min-h-[calc(100svh-5rem)] max-w-[1440px] items-center px-5 pb-36 pt-20 lg:px-10">
            <div className="max-w-4xl">
              <div className="rise mb-7 h-1 w-14 bg-urgent [animation-delay:100ms]" />
              <p className="rise font-display text-lg uppercase tracking-wide text-gold [animation-delay:100ms] md:text-2xl">Chicago · Since 2010</p>
              <h1 className="rise mt-5 max-w-[18ch] text-balance font-display text-[clamp(2.6rem,6vw,6.2rem)] uppercase leading-[0.95] text-paper [animation-delay:200ms]">
                Healing and empowerment through <span className="text-gold">art and sports</span>
              </h1>
              <p className="rise mt-7 max-w-[53ch] text-lg leading-relaxed text-paper/80 [animation-delay:250ms] md:text-xl">
                We embrace the power of arts and sports to lift up youth and mothers impacted by violence to find peace, unity, and possibility.
              </p>
              <div className="rise mt-9 flex flex-wrap items-center gap-4 [animation-delay:300ms]">
                <Button asChild className="h-14 rounded-none bg-urgent px-8 font-display text-sm text-paper shadow-none hover:bg-paper hover:text-ink md:text-base"><a href={donationUrl} target="_blank" rel="noopener noreferrer">Donate Now <ArrowRight className="size-5" /></a></Button>
                <Link to="/mission" className="inline-flex min-h-14 items-center gap-3 border border-paper/50 px-8 font-display text-sm transition-colors hover:border-paper hover:bg-paper hover:text-ink md:text-base">EXPLORE OUR MISSION</Link>
              </div>
            </div>
          </div>
          <div className="absolute inset-x-0 bottom-0 z-10 border-t border-paper/25 bg-ink/80 backdrop-blur-sm">
            <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-5 px-5 py-5 text-xs uppercase lg:grid-cols-[1fr_1fr_2fr] lg:px-10">
              <div><p className="text-paper/45">Location</p><p className="mt-1 font-semibold text-paper">Chicago, Illinois</p></div>
              <div><p className="text-paper/45">Focus</p><p className="mt-1 font-semibold text-paper">Art &amp; Sports</p></div>
              <p className="hidden self-end text-right text-paper/60 lg:block">Creating positive change, together.</p>
            </div>
          </div>
        </section>

        <section className="bg-urgent text-paper">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-12">
            <div className="border-b border-paper/20 px-5 py-14 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-10 lg:py-20">
              <p className="font-display text-xs uppercase text-paper/65">Give with purpose</p>
              <h2 className="mt-5 max-w-[13ch] text-balance font-display text-[clamp(2.4rem,5vw,4.8rem)] leading-[0.98]">Your gift moves the work forward.</h2>
              <Link to="/donate" className="mt-8 inline-flex items-center gap-3 border-b border-paper pb-1 font-display">See how to help <ArrowRight className="size-5" /></Link>
            </div>
            <div className="grid lg:col-span-7 sm:grid-cols-3">
              {[
                ["01", "Expressive arts", "Trauma-informed workshops create room for expression and healing."],
                ["02", "Youth sports", "Programs help young people build confidence, connection, and possibility."],
                ["03", "Community healing", "Families and neighbors find spaces to gather, reflect, and grow."],
              ].map(([number, title, copy]) => (
                <div key={number} className="border-b border-paper/20 px-5 py-10 last:border-b-0 sm:border-b-0 sm:border-r sm:last:border-r-0 lg:px-7 lg:py-20">
                  <p className="font-display text-xs text-paper/55">{number}</p>
                  <h3 className="mt-8 font-display text-2xl leading-none">{title}</h3>
                  <p className="mt-4 leading-relaxed text-paper/75">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4"><p className="section-label">(a) Mission</p></div>
            <div className="lg:col-span-8">
              <h2 className="max-w-[21ch] text-balance font-display text-[clamp(1.9rem,4vw,3.25rem)] leading-[1.07]">Engage through art. Unite through sports. Honor the people creating change.</h2>
              <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink/70">Noah’s Arc Foundation offers trauma-informed expressive art workshops and sports programming that give youth and families space for personal growth, connection, and possibility.</p>
              <Link to="/mission" className="mt-8 inline-flex items-center gap-3 border-b-2 border-ink pb-1 font-display text-sm">EXPLORE OUR MISSION <ArrowRight className="size-4" /></Link>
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
                    <img src={program.image} alt={program.alt} width={1800} height={1200} loading="lazy" className="aspect-[4/3] w-full object-cover grayscale-[18%] transition duration-500 group-hover:grayscale-0" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-paper">
          <div className="mx-auto max-w-[1440px] px-5 py-20 lg:px-10 lg:py-28">
            <p className="section-label">Rock Your Drop</p>
            <div className="mt-5 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <h2 className="max-w-[18ch] font-display text-4xl leading-tight md:text-5xl">Wear the Drop. Make the pledge.</h2>
              <Button asChild className="h-14 w-fit rounded-none bg-urgent px-8 font-display text-paper shadow-none hover:bg-ink">
                <Link to="/rock-your-drop">Rock Your Drop <ArrowRight /></Link>
              </Button>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-3 md:gap-6">
              <img src={dropJoakim.url} alt="Joakim Noah wearing the Drop pendant under a bridge" width={1280} height={854} loading="lazy" className="aspect-[4/5] w-full object-cover md:aspect-[4/3]" />
              <img src={dropBoy.url} alt="A young boy holding his Drop pendant" width={1333} height={2000} loading="lazy" className="aspect-[4/5] w-full object-cover object-top md:aspect-[4/3]" />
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
            <div className="grid grid-cols-2 gap-3 lg:col-span-5">
              <img src={foundersImage.url} alt="Cecilia Rodhe and Joakim Noah together outdoors" width={1294} height={2000} loading="lazy" className="aspect-[1294/2000] w-full object-cover object-top" />
              <img src={joakimPortrait.url} alt="Joakim Noah holding a basketball" width={1294} height={2000} loading="lazy" className="aspect-[1294/2000] w-full object-cover" />
            </div>
          </div>
        </section>

        <section id="donate" className="scroll-mt-16 bg-urgent text-paper">
          <div className="mx-auto max-w-[1440px] px-5 py-20 text-center lg:px-10 lg:py-28">
            <p className="mb-4 font-display text-xs uppercase text-paper/70 md:text-sm">(e) Take Action</p>
            <h2 className="text-balance font-display text-[clamp(2.7rem,7vw,6rem)] leading-[0.95]">Be an Agent of<br />Positive Change.</h2>
            <p className="mx-auto mt-6 max-w-[52ch] text-lg leading-relaxed text-paper/80">Help create more opportunities for young people and families to heal, connect, and thrive through art and sports.</p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Button asChild className="h-14 rounded-none bg-paper px-9 font-display text-base text-urgent shadow-none hover:bg-ink hover:text-paper md:text-lg"><a href={donationUrl} target="_blank" rel="noopener noreferrer">Donate Today</a></Button>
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