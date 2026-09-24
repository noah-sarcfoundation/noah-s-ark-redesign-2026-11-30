import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";

import contactImage from "@/assets/contact-community.jpg";
import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/site-shell";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact Us | Noah’s Arc Foundation" },
    { name: "description", content: "Connect with Noah’s Arc Foundation in Chicago about programs, partnerships, and community involvement." },
    { property: "og:title", content: "Contact Us | Noah’s Arc Foundation" },
    { property: "og:description", content: "Reach the Noah’s Arc Foundation team and help create positive change through art and sports." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ], links: [{ rel: "canonical", href: "/contact" }] }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <PageShell>
      <section className="grid lg:grid-cols-12">
        <div className="px-5 py-16 lg:col-span-5 lg:px-10 lg:py-24">
          <p className="section-label">Say hello</p>
          <h1 className="mt-5 max-w-[10ch] text-balance font-display text-[clamp(3.2rem,7vw,6rem)] leading-[0.94]">Let’s create change together.</h1>
          <p className="mt-7 max-w-[45ch] text-lg leading-relaxed text-ink/70">Questions about programs, partnerships, events, or ways to get involved? Reach out to the foundation team.</p>
          <div className="mt-10 grid gap-5 border-y border-ink/15 py-8">
            <a href="mailto:contactus@noahsarcfoundation.org" className="flex items-center gap-3 text-lg font-semibold hover:text-urgent"><Mail /> contactus@noahsarcfoundation.org</a>
            <p className="flex items-center gap-3 text-lg"><MapPin /> 1932 S. Halsted, #101, Chicago, IL 60608</p>
          </div>
          <Button asChild className="mt-8 h-12 rounded-none bg-urgent px-6 font-display text-paper shadow-none hover:bg-ink">
            <a href="mailto:contactus@noahsarcfoundation.org">Send an email</a>
          </Button>
        </div>
        <div className="lg:col-span-7">
          <img src={contactImage} alt="A family receiving a warm welcome at a community arts center" width={1600} height={1008} className="h-full min-h-[520px] w-full object-cover" />
        </div>
      </section>
    </PageShell>
  );
}
