import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-shell";

export function ProgramPage({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  children: ReactNode;
}) {
  return (
    <PageShell>
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-ink text-paper lg:min-h-[680px]">
        <img src={image} alt={imageAlt} width={1800} height={1200} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 lg:px-10 lg:py-20">
          <div>
            <p className="font-display text-xs uppercase text-gold md:text-sm">{eyebrow}</p>
            <h1 className="mt-5 max-w-[11ch] text-balance font-display text-[clamp(3.2rem,8vw,7rem)] leading-[0.92]">{title}</h1>
            <p className="mt-7 max-w-[54ch] text-lg leading-relaxed text-paper/75 md:text-xl">{intro}</p>
          </div>
        </div>
      </section>
      {children}
      <section className="bg-urgent px-5 py-16 text-paper lg:px-10 lg:py-20">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-8 md:flex-row md:items-end">
          <h2 className="max-w-[16ch] font-display text-[clamp(2.3rem,5vw,4.5rem)] leading-none">Help the work keep moving.</h2>
          <Button asChild className="h-14 w-fit rounded-none bg-paper px-8 font-display text-urgent shadow-none hover:bg-ink hover:text-paper">
            <Link to="/donate">Donate now <ArrowRight /></Link>
          </Button>
        </div>
      </section>
    </PageShell>
  );
}

export function StorySection({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="mx-auto grid max-w-[1440px] gap-8 px-5 py-16 lg:grid-cols-12 lg:gap-12 lg:px-10 lg:py-24">
      <p className="section-label lg:col-span-3">{label}</p>
      <div className="lg:col-span-9">
        <h2 className="max-w-[20ch] text-balance font-display text-[clamp(2rem,4vw,3.5rem)] leading-tight">{title}</h2>
        <div className="mt-7 max-w-[72ch] space-y-5 text-lg leading-relaxed text-ink/70">{children}</div>
      </div>
    </section>
  );
}