import { Link } from "@tanstack/react-router";
import { ChevronDown, Facebook, Instagram, Linkedin, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { donationUrl } from "@/lib/donation";
import logoDark from "@/assets/naf-logo-dark.png.asset.json";
import logoLight from "@/assets/naf-logo-light.png.asset.json";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const externalSite = "https://noahsarcfoundation.org";

const socials = [
  { label: "Instagram", href: "https://www.instagram.com/noahsarcfdn/?hl=en", Icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/profile.php?id=100092605150164", Icon: Facebook },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/15260957/", Icon: Linkedin },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-5 px-5 lg:px-10">
        <Link to="/" className="flex min-w-0 items-center" aria-label="Noah’s Arc Foundation home">
          <img src={logoDark.url} alt="Noah’s Arc Foundation" className="h-auto w-[220px] max-w-[58vw] object-contain object-left sm:w-[270px]" />
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold xl:flex" aria-label="Main navigation">
          <details className="group relative"><summary className="flex cursor-pointer list-none items-center gap-1 px-2 py-2 [&::-webkit-details-marker]:hidden">About <ChevronDown className="size-4 transition-transform group-open:rotate-180" /></summary><div className="absolute left-0 top-full z-50 grid w-52 border border-ink/15 bg-paper p-2 shadow-lg"><Link to="/mission" className="px-3 py-2 hover:bg-ink/5">Our Mission &amp; Values</Link><Link to="/founders" className="px-3 py-2 hover:bg-ink/5">Our Founders</Link><Link to="/team" className="px-3 py-2 hover:bg-ink/5">Team</Link></div></details>
          <details className="group relative"><summary className="flex cursor-pointer list-none items-center gap-1 px-2 py-2 [&::-webkit-details-marker]:hidden">Programs <ChevronDown className="size-4 transition-transform group-open:rotate-180" /></summary><div className="absolute left-0 top-full z-50 grid w-64 border border-ink/15 bg-paper p-2 shadow-lg"><Link to="/programs" className="px-3 py-2 hover:bg-ink/5">All Programs</Link><Link to="/programs/expression" className="px-3 py-2 hover:bg-ink/5">Expression from the Inside™</Link><Link to="/programs/girls-league" className="px-3 py-2 hover:bg-ink/5">NAF Girls League</Link><Link to="/programs/ladies-of-the-arc" className="px-3 py-2 hover:bg-ink/5">Ladies of the Arc</Link><Link to="/rock-your-drop" className="px-3 py-2 hover:bg-ink/5">Rock Your Drop</Link></div></details>
          <Link to="/blog" activeProps={{ className: "text-urgent" }} className="transition-colors hover:text-urgent">Blog</Link>
          <Link to="/news" activeProps={{ className: "text-urgent" }} className="transition-colors hover:text-urgent">News</Link>
          <Link to="/contact" activeProps={{ className: "text-urgent" }} className="transition-colors hover:text-urgent">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="h-10 rounded-none bg-urgent px-5 font-display text-xs text-paper shadow-none hover:bg-ink md:text-sm">
            <a href={donationUrl} target="_blank" rel="noopener noreferrer">DONATE</a>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
             className="rounded-none xl:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="grid max-h-[calc(100vh-5rem)] overflow-y-auto border-t border-ink/10 bg-paper px-5 py-3 font-semibold xl:hidden" aria-label="Mobile navigation">
          <p className="pt-3 text-xs uppercase text-urgent">About</p>
          <Link to="/mission" className="py-2" onClick={() => setMenuOpen(false)}>Our Mission &amp; Values</Link>
          <Link to="/founders" className="py-2" onClick={() => setMenuOpen(false)}>Our Founders</Link>
          <Link to="/team" className="py-2" onClick={() => setMenuOpen(false)}>Team</Link>
          <p className="pt-3 text-xs uppercase text-urgent">Programs</p>
          <Link to="/programs" className="py-2" onClick={() => setMenuOpen(false)}>All Programs</Link>
          <Link to="/programs/expression" className="py-2" onClick={() => setMenuOpen(false)}>Expression from the Inside™</Link>
          <Link to="/programs/girls-league" className="py-2" onClick={() => setMenuOpen(false)}>NAF Girls League</Link>
          <Link to="/programs/ladies-of-the-arc" className="py-2" onClick={() => setMenuOpen(false)}>Ladies of the Arc</Link>
          <Link to="/rock-your-drop" className="py-2" onClick={() => setMenuOpen(false)}>Rock Your Drop</Link>
          <Link to="/blog" className="py-3" onClick={() => setMenuOpen(false)}>Blog</Link>
          <Link to="/news" className="py-3" onClick={() => setMenuOpen(false)}>News</Link>
          <Link to="/contact" className="py-3" onClick={() => setMenuOpen(false)}>Contact</Link>
        </nav>
      ) : null}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto max-w-[1440px] px-5 py-14 lg:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
             <img src={logoLight.url} alt="Noah’s Arc Foundation" className="h-auto w-full max-w-sm object-contain object-left" />
            <p className="mt-2 max-w-[42ch] font-display text-sm uppercase text-paper/70">Healing &amp; Empowerment Through Art &amp; Sports Since 2010.</p>
            <div className="mt-6 flex items-center gap-3">
              {socials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} — opens in a new tab`}
                  className="flex size-11 items-center justify-center border border-paper/25 text-paper/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="size-5" aria-hidden />
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/70">
            <Link to="/mission" className="transition-colors hover:text-gold">Mission</Link>
            <Link to="/programs" className="transition-colors hover:text-gold">Programs</Link>
            <Link to="/blog" className="transition-colors hover:text-gold">Blog</Link>
            <Link to="/news" className="transition-colors hover:text-gold">News</Link>
            <a href={donationUrl} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-gold">Donate</a>
            <Link to="/contact" className="transition-colors hover:text-gold">Contact</Link>
          </div>
        </div>
        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-paper/15 pt-6 text-xs text-paper/40 md:flex-row">
          <p>© 2026 Noah’s Arc Foundation. All rights reserved.</p>
          <a href={externalSite} className="hover:text-gold">Visit current foundation website</a>
        </div>
      </div>
    </footer>
  );
}

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (window.sessionStorage.getItem("naf-newsletter-dismissed")) return;
    const timer = window.setTimeout(() => setOpen(true), 2200);
    return () => window.clearTimeout(timer);
  }, []);

  const formRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const el = formRef.current;
      if (!el || el.querySelector("script")) return;
      const script = document.createElement("script");
      script.src = "https://s3-us-west-2.amazonaws.com/bloomerang-public-cdn/noahsarcfoundation/.widget-js/28672.js";
      script.type = "text/javascript";
      el.appendChild(script);
    }, 50);
    return () => window.clearTimeout(t);
  }, [open]);

  function dismiss() {
    window.sessionStorage.setItem("naf-newsletter-dismissed", "true");
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={(nextOpen) => nextOpen ? setOpen(true) : dismiss()}>
      <DialogContent className="max-w-xl rounded-none border-0 bg-gold p-0 text-ink shadow-2xl [&>button]:hidden">
        <div className="grid min-h-80 content-between p-7 sm:p-10">
          <div className="flex items-start justify-between gap-6">
            <span className="font-display text-xs uppercase">Stay connected</span>
            <DialogClose asChild>
              <Button type="button" variant="ghost" size="icon" className="-mr-2 -mt-2 rounded-none" aria-label="Close email invitation"><X /></Button>
            </DialogClose>
          </div>
          <div>
            <DialogTitle className="max-w-[10ch] font-display text-4xl leading-none sm:text-5xl">Follow the Arc.</DialogTitle>
            <DialogDescription className="mt-4 max-w-[42ch] text-base leading-relaxed text-ink/70">
              Join the Noah’s Arc Foundation email list for program updates, impact stories, and ways to take action.
            </DialogDescription>
          </div>
          <div ref={formRef} className="bloomerang-signup mt-6" />
          <div className="mt-4 flex flex-wrap gap-3">
            <Button asChild variant="outline" className="h-12 rounded-none border-2 border-ink bg-transparent px-6 font-display shadow-none hover:bg-paper">
              <a href={donationUrl} target="_blank" rel="noopener noreferrer" onClick={dismiss}>Donate now</a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-paper font-body text-ink antialiased selection:bg-urgent selection:text-paper">
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <NewsletterPopup />
    </div>
  );
}

export function PageIntro({ label, title, copy, image, imageAlt = "" }: { label: string; title: string; copy: string; image?: string; imageAlt?: string }) {
  if (image) {
    return (
      <section className="relative isolate flex min-h-[520px] items-end overflow-hidden bg-ink text-paper lg:min-h-[640px]">
        <img src={image} alt={imageAlt} width={1800} height={1200} className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/10" />
        <div className="mx-auto w-full max-w-[1440px] px-5 py-14 lg:px-10 lg:py-20">
          <p className="font-display text-xs uppercase text-gold md:text-sm">{label}</p>
          <h1 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(3rem,8vw,7rem)] leading-[0.93]">{title}</h1>
          <p className="mt-7 max-w-[62ch] text-lg leading-relaxed text-paper/80 md:text-xl">{copy}</p>
        </div>
      </section>
    );
  }
  return (
    <section className="border-b border-ink/15">
      <div className="mx-auto max-w-[1440px] px-5 py-16 lg:px-10 lg:py-24">
        <p className="section-label">{label}</p>
        <h1 className="mt-5 max-w-[14ch] text-balance font-display text-[clamp(3rem,8vw,7rem)] leading-[0.93]">{title}</h1>
        <p className="mt-7 max-w-[62ch] text-lg leading-relaxed text-ink/70 md:text-xl">{copy}</p>
      </div>
    </section>
  );
}
