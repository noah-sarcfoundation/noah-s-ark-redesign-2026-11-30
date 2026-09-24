import { Link } from "@tanstack/react-router";
import { ChevronDown, Mail, Menu, X } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

const externalSite = "https://noahsarcfoundation.org";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 lg:px-10">
        <Link to="/" className="font-display text-base leading-none md:text-lg" aria-label="Noah’s Arc Foundation home">
          NOAH’S ARC<span className="text-urgent">.</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex" aria-label="Main navigation">
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="h-9 rounded-none px-2 font-semibold">About <ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent align="start" className="w-52 rounded-none border-ink/15 bg-paper p-2"><DropdownMenuItem asChild className="rounded-none"><Link to="/mission">Our Mission</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-none"><Link to="/founders">Our Founders</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-none"><Link to="/team">Board Members</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          <DropdownMenu><DropdownMenuTrigger asChild><Button variant="ghost" className="h-9 rounded-none px-2 font-semibold">Programs <ChevronDown /></Button></DropdownMenuTrigger><DropdownMenuContent align="start" className="w-64 rounded-none border-ink/15 bg-paper p-2"><DropdownMenuItem asChild className="rounded-none"><Link to="/programs">All Programs</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-none"><Link to="/programs/expression">Expression from the Inside™</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-none"><Link to="/programs/girls-league">NAF Girls League</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-none"><Link to="/programs/ladies-of-the-arc">Ladies of the Arc</Link></DropdownMenuItem><DropdownMenuItem asChild className="rounded-none"><Link to="/rock-your-drop">Rock Your Drop</Link></DropdownMenuItem></DropdownMenuContent></DropdownMenu>
          <Link to="/blog" activeProps={{ className: "text-urgent" }} className="transition-colors hover:text-urgent">Stories</Link>
          <Link to="/news" activeProps={{ className: "text-urgent" }} className="transition-colors hover:text-urgent">News</Link>
          <Link to="/contact" activeProps={{ className: "text-urgent" }} className="transition-colors hover:text-urgent">Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild className="h-10 rounded-none bg-urgent px-5 font-display text-xs text-paper shadow-none hover:bg-ink md:text-sm">
            <Link to="/donate">DONATE</Link>
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="rounded-none lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {menuOpen ? (
        <nav className="grid border-t border-ink/10 bg-paper px-5 py-3 font-semibold lg:hidden" aria-label="Mobile navigation">
          <p className="pt-3 text-xs uppercase text-urgent">About</p>
          <Link to="/mission" className="py-2" onClick={() => setMenuOpen(false)}>Our Mission</Link>
          <Link to="/founders" className="py-2" onClick={() => setMenuOpen(false)}>Our Founders</Link>
          <Link to="/team" className="py-2" onClick={() => setMenuOpen(false)}>Board Members</Link>
          <p className="pt-3 text-xs uppercase text-urgent">Programs</p>
          <Link to="/programs" className="py-2" onClick={() => setMenuOpen(false)}>All Programs</Link>
          <Link to="/programs/expression" className="py-2" onClick={() => setMenuOpen(false)}>Expression from the Inside™</Link>
          <Link to="/programs/girls-league" className="py-2" onClick={() => setMenuOpen(false)}>NAF Girls League</Link>
          <Link to="/programs/ladies-of-the-arc" className="py-2" onClick={() => setMenuOpen(false)}>Ladies of the Arc</Link>
          <Link to="/rock-your-drop" className="py-2" onClick={() => setMenuOpen(false)}>Rock Your Drop</Link>
          <Link to="/blog" className="py-3" onClick={() => setMenuOpen(false)}>Stories</Link>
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
            <p className="font-display text-2xl">NOAH’S ARC<span className="text-urgent">.</span></p>
            <p className="mt-2 max-w-[42ch] text-sm text-paper/60">Chicago, Illinois · Creating positive change through art and sports.</p>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm text-paper/70">
            <Link to="/mission" className="transition-colors hover:text-gold">Mission</Link>
            <Link to="/programs" className="transition-colors hover:text-gold">Programs</Link>
            <Link to="/blog" className="transition-colors hover:text-gold">Stories</Link>
            <Link to="/news" className="transition-colors hover:text-gold">News</Link>
            <Link to="/donate" className="transition-colors hover:text-gold">Donate</Link>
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
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-12 rounded-none bg-ink px-6 font-display text-paper shadow-none hover:bg-urgent">
              <a href="mailto:contactus@noahsarcfoundation.org?subject=Join%20the%20NAF%20email%20list"><Mail /> Join the list</a>
            </Button>
            <Button asChild variant="outline" className="h-12 rounded-none border-2 border-ink bg-transparent px-6 font-display shadow-none hover:bg-paper">
              <Link to="/donate" onClick={dismiss}>Donate now</Link>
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

export function PageIntro({ label, title, copy }: { label: string; title: string; copy: string }) {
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
