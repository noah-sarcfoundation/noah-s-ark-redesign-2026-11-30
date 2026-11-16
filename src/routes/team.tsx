import { createFileRoute } from "@tanstack/react-router";

import aiesha from "@/assets/aiesha-williams.asset.json";
import anthonyD from "@/assets/anthony-douglas.asset.json";
import anthonyM from "@/assets/anthony-moseley.asset.json";
import becky from "@/assets/becky-carroll.asset.json";
import benny from "@/assets/benny-estrada.asset.json";
import brent from "@/assets/brent-cohen.asset.json";
import clinton from "@/assets/clinton-boyd.asset.json";
import heather from "@/assets/heather-morris.asset.json";
import joe from "@/assets/joe-montgomery.asset.json";
import yolam from "@/assets/yolam-anderson-golhor.asset.json";
import teamHero from "@/assets/team-community-hero.webp.asset.json";
import { PageIntro, PageShell } from "@/components/site-shell";

const board = [
  { name: "Dr. Clinton Boyd, Jr.", role: "Board Chair", image: clinton.url, bio: "Executive Director of Fathers, Families & Healthy Communities and a researcher at Chapin Hall, focused on strengthening families and advancing racial equity." },
  { name: "Anthony Moseley", role: "Board Vice Chair", image: anthonyM.url, bio: "Chicago arts and social impact leader and Artistic Director of Collaboraction, using storytelling to inspire empathy and community change." },
  { name: "Aiesha Williams", role: "Board Treasurer", image: aiesha.url, bio: "Market Leader and Director at Your Part-Time Controller, specializing in nonprofit financial management and organizational strength." },
  { name: "Becky Carroll", role: "Board Member", image: becky.url, bio: "Founder and President of C-Strategies Inc. and a public affairs strategist committed to advocacy, communication, and equity." },
  { name: "Brent J. Cohen", role: "Board Member", image: brent.url, bio: "Social impact leader, founder of Brent Cohen Consulting Inc., and Senior Fellow at NYU’s Marron Institute of Urban Management." },
  { name: "Anthony D. Douglas, II, MD, MPH", role: "Board Member", image: anthonyD.url, bio: "Physician dedicated to trauma care, health equity, violence prevention, and advocacy within urban communities." },
  { name: "Benny Estrada", role: "Board Member", image: benny.url, bio: "Senior Director of Street Outreach at New Life Centers of Chicagoland and founder of La Villita Basketball." },
  { name: "Joe Montgomery", role: "Board Member", image: joe.url, bio: "Attorney and advocate specializing in student rights, school discipline, special education, access, and opportunity." },
  { name: "Heather Morris", role: "Board Member", image: heather.url, bio: "Senior Vice President of Marketing at Magellan Corporation with more than 20 years of experience in sales and leadership." },
  { name: "Yolam Anderson-Golhor", role: "Board Member", image: yolam.url, bio: "Social worker and strategist who uses sport as a platform for social impact and expands opportunities for youth." },
];

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "Board Members | Noah’s Arc Foundation" },
    { name: "description", content: "Meet the board members championing Noah’s Arc Foundation’s mission." },
    { property: "og:title", content: "Board Members | Noah’s Arc Foundation" },
    { property: "og:description", content: "Leaders in community, arts, health, education, finance, and social impact guiding Noah’s Arc Foundation." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/team" }] }), component: TeamPage,
});

function TeamPage() { return <PageShell><PageIntro label="About / Board" title="Champions of the mission." copy="A dedicated board brings visionary leadership, advocacy, and experience to Noah’s Arc Foundation’s work." image={teamHero.url} imageAlt="Noah’s Arc Foundation team members and partners at a community event" /><section className="mx-auto grid max-w-[1440px] gap-x-7 gap-y-14 px-5 py-16 sm:grid-cols-2 lg:grid-cols-3 lg:px-10 lg:py-24">{board.map(member => <article key={member.name} className="border-t-4 border-ink pt-4"><img src={member.image} alt={`${member.name}, ${member.role}`} className="aspect-[4/3] w-full object-cover object-top" /><p className="mt-5 font-display text-xs uppercase text-urgent">{member.role}</p><h2 className="mt-2 font-display text-2xl leading-tight">{member.name}</h2><p className="mt-3 leading-relaxed text-ink/70">{member.bio}</p></article>)}</section></PageShell>; }