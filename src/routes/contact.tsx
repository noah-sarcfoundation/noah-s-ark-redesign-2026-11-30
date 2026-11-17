import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin } from "lucide-react";

import contactAsset from "@/assets/client-contact-hero.webp.asset.json";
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

const TOPICS = ["General question", "Programs", "Partnership", "Volunteering", "Press", "Other"] as const;

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", topic: TOPICS[0] as string, message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);

  const update = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
    setSent(false);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const next: Record<string, string> = {};
    if (form.name.trim().length < 2) next["name"] = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next["email"] = "Please enter a valid email address.";
    if (form.message.trim().length < 10) next["message"] = "Please write a few words about your message.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(`[Website contact] ${form.topic} — ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nTopic: ${form.topic}\n\n${form.message.trim()}`,
    );
    window.location.href = `mailto:contactus@noahsarcfoundation.org?subject=${subject}&body=${body}`;
    setSent(true);
  };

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
          <img src={contactAsset.url} alt="Joakim Noah speaking with young basketball players in white jerseys" width={2000} height={1294} className="h-full min-h-[520px] w-full object-cover" />
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper px-5 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="section-label">Send a message</p>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,4vw,3.4rem)] leading-[0.98]">How can we help?</h2>
            <p className="mt-6 max-w-[42ch] leading-relaxed text-ink/70">Fill out the form and the foundation team will get back to you. Your message opens in your own email app, addressed to us — nothing is sent until you press send there.</p>
          </div>
          <form noValidate onSubmit={handleSubmit} className="grid gap-6 lg:col-span-8 lg:grid-cols-2">
            <Field label="Your name" error={errors["name"]} className="lg:col-span-1">
              <input
                type="text"
                value={form.name}
                onChange={(e) => update("name", e.target.value)}
                maxLength={100}
                autoComplete="name"
                className={inputClass}
                placeholder="Jane Doe"
              />
            </Field>
            <Field label="Email address" error={errors["email"]} className="lg:col-span-1">
              <input
                type="email"
                value={form.email}
                onChange={(e) => update("email", e.target.value)}
                maxLength={255}
                autoComplete="email"
                className={inputClass}
                placeholder="you@example.org"
              />
            </Field>
            <Field label="Topic" className="lg:col-span-2">
              <select
                value={form.topic}
                onChange={(e) => update("topic", e.target.value)}
                className={`${inputClass} appearance-none`}
              >
                {TOPICS.map((topic) => <option key={topic} value={topic}>{topic}</option>)}
              </select>
            </Field>
            <Field label="Message" error={errors["message"]} className="lg:col-span-2">
              <textarea
                value={form.message}
                onChange={(e) => update("message", e.target.value)}
                maxLength={1500}
                rows={6}
                className={`${inputClass} resize-y`}
                placeholder="Tell us what’s on your mind…"
              />
            </Field>
            <div className="flex flex-wrap items-center gap-5 lg:col-span-2">
              <Button type="submit" className="h-12 rounded-none bg-urgent px-8 font-display text-paper shadow-none hover:bg-ink">
                Send message
              </Button>
              {sent && <p className="font-semibold text-ink" role="status">Your email app should be open with your message ready to send.</p>}
            </div>
          </form>
        </div>
      </section>
    </PageShell>
  );
}

const inputClass = "w-full rounded-none border border-ink/25 bg-transparent px-4 py-3 text-base text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-urgent";

function Field({ label, error, className, children }: { label: string; error?: string | undefined; className?: string; children: React.ReactNode }) {
  return (
    <label className={`grid gap-2 ${className ?? ""}`}>
      <span className="text-sm font-semibold uppercase tracking-wide text-ink/70">{label}</span>
      {children}
      {error && <span className="text-sm font-semibold text-urgent">{error}</span>}
    </label>
  );
}
