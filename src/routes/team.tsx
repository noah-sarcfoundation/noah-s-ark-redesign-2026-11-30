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
import teamHero from "@/assets/updated-team-hero.webp.asset.json";
import kelly from "@/assets/kelly-powers.webp.asset.json";
import yelena from "@/assets/yelena-noah.webp.asset.json";
import michael from "@/assets/michael-rangel.webp.asset.json";
import ted from "@/assets/ted-christians.webp.asset.json";
import nortasha from "@/assets/nortasha-stingley.webp.asset.json";
import { PageIntro, PageShell } from "@/components/site-shell";

const staff = [
  { name: "Kelly Powers", role: "Executive Director", image: kelly.url, bio: "Kelly Powers (she/her/hers) serves as Executive Director of Noah’s Arc Foundation, bringing more than 20 years of social sector experience to the organization. A passionate social justice advocate, Kelly has served as a classroom teacher, nonprofit founder, and executive leader focused on education, youth development, and organizational growth. A committed Chicagoan, she has helped organizations strengthen operations, navigate growth, and deepen their impact for children and families. At Noah’s Arc Foundation, Kelly is advancing the Foundation’s vision to ignite the spark in every child for a more unified and conscious Chicago." },
  { name: "Yelena Noah", role: "Director of Social Media & Communications", image: yelena.url, bio: "Yelena Noah (she/her/hers) has been part of Noah’s Arc Foundation’s story since its founding in 2010 by her mother, Cecilia Rodhe, and brother, Joakim Noah. After years of supporting the foundation, she took on an active leadership role and now serves as Director of Social Media and Communications. She holds a bachelor’s degree in liberal arts, with a focus on sociology and political science, and completed an internship with the United Nations Economic and Social Council (ECOSOC). As an artist herself, Yelena brings a creative perspective to sharing NAF’s work and the stories of its community." },
  { name: "Michael Rangel", role: "Program Manager, Expression From the Inside & Ladies of the Arc", image: michael.url, bio: "Michael Rangel (he/him/his) is the Senior Program Manager of Expressive Arts. He is a Licensed Clinical Social Worker and Dance/Movement Therapist. Michael works with our premier expressive arts programs: Expression from the Inside and the Ladies of the Arc. Michael's work focuses on training our Ladies of the Arc as Expressive Art Coaches and ensuring we provide holistic, trauma-informed, and intermodal art experiences for our youth and families. Michael received his master's in Social Work from Loyola University Chicago, master's in Critical Ethic Studies and Women and Gender Studies from DePaul University, and post-maters alternative route dance/movement therapy certification and training from the Embodied Education Institute of Chicago." },
  { name: "Ted Christians", role: "Program Director", image: ted.url, bio: "Ted Christians (he/him/his) brings more than 25 years of experience leading and scaling initiatives in youth development, education, workforce development, and community violence intervention. Previously, Ted served as the founding Executive Director and CEO of Amplify Chicago/Detroit at The Academy Group, co-founder of Amplify Property Solutions LLC, and CEO of Umoja Student Development Corporation. Throughout his career, he has focused on creating opportunities for young people and strengthening communities through innovative programming, strategic partnerships, and organizational leadership. A longtime Chicago resident, Ted holds a Master of Arts from the University of Chicago and is a Leadership Greater Chicago Fellow." },
  { name: "Nortasha Stingley", role: "Program Coordinator, Expression From the Inside & Ladies of the Arc", image: nortasha.url, bio: "" },
];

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
    { title: "Our Team & Board | Noah’s Arc Foundation" },
    { name: "description", content: "Meet the staff and board members advancing Noah’s Arc Foundation’s work through art, sports, and community." },
    { property: "og:title", content: "Our Team & Board | Noah’s Arc Foundation" },
    { property: "og:description", content: "Meet the people leading Noah’s Arc Foundation’s programs, communications, and mission." },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/team" }] }), component: TeamPage,
});

function TeamPage() {
  return (
    <PageShell>
      <PageIntro label="About / Team" title="Champions of the mission." copy="Our staff and board bring leadership, advocacy, and experience to Noah’s Arc Foundation’s work." image={teamHero.url} imageAlt="Ladies of the Arc members in yellow shirts in front of an Empowering mural" />
      <section aria-labelledby="staff-heading" className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <h2 id="staff-heading" className="mb-10 font-display text-3xl sm:text-4xl">Our Team</h2>
        <div className="grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {staff.map(member => (
            <article key={member.name} className="min-w-0 border-t-4 border-urgent pt-4">
              <img src={member.image} alt={member.name} width={1600} height={1600} loading="lazy" className="aspect-square w-full object-cover" />
              <h3 className="mt-5 font-display text-2xl leading-tight">{member.name}</h3>
              <p className="mt-2 text-sm font-semibold text-urgent">{member.role}</p>
              {member.bio ? <p className="mt-4 leading-relaxed text-ink/70">{member.bio}</p> : null}
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="board-heading" className="border-t border-ink/15">
        <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
          <h2 id="board-heading" className="mb-10 font-display text-3xl sm:text-4xl">Board Members</h2>
          <div className="grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {board.map(member => (
              <article key={member.name} className="min-w-0 border-t-4 border-ink pt-4">
                <img src={member.image} alt={`${member.name}, ${member.role}`} loading="lazy" className="aspect-[4/3] w-full object-cover object-top" />
                <p className="mt-5 font-display text-xs uppercase text-urgent">{member.role}</p>
                <h3 className="mt-2 font-display text-2xl leading-tight">{member.name}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}