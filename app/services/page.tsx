import type { Metadata } from "next";
import Link from "next/link";
import clsx from "clsx";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Reveal from "@/components/Reveal";
import { SITE_URL } from "@/lib/constants";

const title = "AI Voice Agent Setup & Services | SimplyAI Studio";
const description =
  "Done-for-you AI voice agent setup for small businesses: 24/7 call answering, lead qualification, and appointment booking. Websites and CRM automation available too.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/services` },
  openGraph: { title, description, url: `${SITE_URL}/services` },
  twitter: { title, description },
};

const voiceFeatures = [
  "Custom voice, greeting, and script for your business",
  "Answers calls 24/7, including nights and weekends",
  "Books appointments into your calendar",
  "Qualifies leads and captures details to your CRM",
  "Text/email summary and transcript after every call",
  "Warm transfer to you or your team when needed",
  "Number forwarding setup and live-call testing",
  "Recorded walkthrough and post-launch support",
];

const packages = [
  {
    tier: "Tier 1",
    name: "Starter Site",
    best: "Best for new businesses & solo operators",
    price: "$999",
    priceNote: "One-time · 50% deposit to start",
    icon: "🌱",
    popular: false,
    features: [
      "4–6 professional pages",
      "Mobile-responsive design",
      "Contact form with email alerts",
      "Google Maps embed",
      "Basic on-page SEO",
      "1 revision round",
      "5–7 day delivery",
      "You own 100% of the site",
    ],
  },
  {
    tier: "Tier 2",
    name: "Professional Site",
    best: "Best for established local businesses",
    price: "$2,200",
    priceNote: "Starting at · custom quote available",
    icon: "🏢",
    popular: true,
    features: [
      "8–12 custom pages",
      "Custom design (not a template)",
      "AI-assisted copywriting",
      "Google Analytics 4 setup",
      "Google Search Console",
      "Blog / news section",
      "2 revision rounds",
      "10–14 day delivery",
    ],
  },
  {
    tier: "Tier 3",
    name: "Growth Package",
    best: "Best for businesses ready to automate",
    price: "$5,500",
    priceNote: "Starting at · full automation included",
    icon: "🚀",
    popular: false,
    features: [
      "Everything in Professional",
      "GoHighLevel CRM setup",
      "Auto lead capture + follow-up SMS",
      "Smart scheduling + booking widget",
      "Appointment reminder sequences",
      "Automated review requests",
      "n8n workflow automation",
      "3–4 week delivery",
    ],
  },
];

const addons = [
  {
    icon: "🔗",
    name: "CRM Integration",
    description: "Connect your website form directly to GoHighLevel CRM. Every lead auto-captured, tagged, and ready in your pipeline.",
    price: "$950 one-time",
  },
  {
    icon: "📅",
    name: "Smart Scheduling",
    description: "Embedded booking widget + automated 24hr and 1hr SMS reminders. Reduce no-shows and eliminate phone tag.",
    price: "$500 one-time",
  },
  {
    icon: "⭐",
    name: "Review Automation",
    description: "Auto-send Google review requests 2 hours after each completed appointment. Build your reputation on autopilot.",
    price: "$400 one-time",
  },
  {
    icon: "✍️",
    name: "Professional Copywriting",
    description: "Full AI-assisted copy for all pages, crafted for your specific industry and target customer in San Antonio.",
    price: "$650 one-time",
  },
  {
    icon: "⚡",
    name: "Rush Delivery",
    description: "Need it fast? Rush builds prioritized for 2–3 business day delivery on Tier 1 projects. Weekend work included.",
    price: "+$950 surcharge",
  },
];

const retainers = [
  {
    name: "No Retainer",
    price: "$0",
    period: "Pay $150/hr for updates as needed",
    highlight: false,
    features: ["Updates billed at $150/hr", "You manage everything yourself", "48hr response on paid requests"],
  },
  {
    name: "Basic Maintenance",
    price: "$299",
    period: "per month",
    highlight: false,
    features: [
      "Monthly uptime + speed check",
      "Up to 2hrs content updates",
      "Google Analytics report",
      "Domain & hosting renewal alerts",
      "24hr response time",
    ],
  },
  {
    name: "Pro Maintenance",
    price: "$499",
    period: "per month",
    highlight: true,
    features: [
      "Everything in Basic",
      "Automation health check monthly",
      "CRM workflow monitoring",
      "Up to 4hrs content updates",
      "Monthly performance PDF report",
      "4hr response time",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      <Hero
        compact
        badge="Services"
        headline={
          <>
            AI Voice Agents,{" "}
            <em style={{ fontStyle: "normal", color: "#E8B84B" }}>Set Up For You.</em>
          </>
        }
        subheadline="We build, test, and launch your AI receptionist. Websites and automation are available as add-on packages."
      />

      {/* VOICE AGENT (MAIN SERVICE) */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <Reveal>
              <div className="text-xs font-bold uppercase tracking-widest mb-2 text-gold">
                Our Main Service
              </div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-4 text-navy">
                AI Voice Agent Setup
              </h2>
              <p className="text-base leading-relaxed mb-6 text-gray-text">
                A voice agent trained on your business that answers every call, answers common questions, qualifies leads, and books appointments — day or night. Pricing is scoped to your call volume and integrations, so you only pay for what you need.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm bg-gold hover:bg-gold-light text-navy hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(201,146,42,0.3)] transition-all duration-200"
              >
                Book a Free Demo Call →
              </Link>

              <div className="mt-6 rounded-xl p-4 border border-gray-border bg-cream flex items-start gap-3">
                <span className="text-xl flex-shrink-0" aria-hidden="true">🌐</span>
                <p className="text-sm leading-relaxed text-gray-text">
                  <strong className="text-navy">Need a site too?</strong> Bundle a Starter
                  Website for just <strong className="text-gold">$499</strong> when you sign
                  up for voice agent service — half the $999 standalone price below.
                </p>
              </div>
            </Reveal>
            <ul className="flex flex-col gap-3 rounded-2xl p-7 border border-gold bg-[rgba(201,146,42,0.05)]">
              {voiceFeatures.map((f, i) => (
                <Reveal as="li" key={f} delay={i * 60} className="flex items-start gap-2 text-sm text-gray-text">
                  <span className="text-gold-light flex-shrink-0 mt-px" aria-hidden="true">◆</span>
                  {f}
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* PACKAGES */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-xs font-bold uppercase tracking-widest mb-2 text-gold">
            Websites &amp; Automation
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-3 text-navy">
            Need a Website Too?
          </h2>
          <p className="text-base leading-relaxed mb-10 max-w-lg text-gray-text">
            Standalone pricing below. Already signing up for the voice agent? Bundle a
            Starter Website for $499 instead — see above.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {packages.map((pkg, i) => (
              <Reveal key={pkg.name} delay={i * 100} className="h-full">
              <div
                className={clsx(
                  "rounded-2xl p-7 border relative transition-all duration-200 flex flex-col hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(13,31,53,0.1)] h-full",
                  pkg.popular
                    ? "border-gold bg-[rgba(201,146,42,0.05)] shadow-[0_0_0_2px_rgba(201,146,42,0.2)]"
                    : "border-gray-border bg-white hover:border-gold"
                )}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full bg-gold text-navy whitespace-nowrap">
                    Most Popular
                  </div>
                )}
                <div className="text-3xl mb-3" aria-hidden="true">{pkg.icon}</div>
                <div className="text-xs font-mono font-medium tracking-wider mb-1 text-gold">
                  {pkg.tier}
                </div>
                <h3 className="font-serif text-xl font-bold mb-1 text-navy">
                  {pkg.name}
                </h3>
                <p className="text-xs italic mb-4 text-gray-text">
                  {pkg.best}
                </p>
                <div className="font-serif text-3xl font-black mb-0.5 text-gold">
                  {pkg.price}
                </div>
                <p className="text-xs mb-5" style={{ color: "#9AA0B0" }}>
                  {pkg.priceNote}
                </p>
                <div className="h-px bg-gray-border mb-5" />
                <ul className="flex flex-col gap-2.5 flex-1">
                  {pkg.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-gray-text">
                      <span className="text-gold-light flex-shrink-0 mt-px" aria-hidden="true">◆</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={clsx(
                    "mt-6 w-full py-3 rounded-lg text-sm font-semibold text-center block transition-all duration-200",
                    pkg.popular
                      ? "bg-gold text-navy hover:bg-gold-light"
                      : "border border-gold/40 text-gold hover:bg-gold hover:text-navy"
                  )}
                >
                  Get Started →
                </Link>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-xs font-bold uppercase tracking-widest mb-2 text-gold">
            Add-Ons
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-3 text-navy">
            Supercharge Your Package
          </h2>
          <p className="text-base leading-relaxed mb-10 max-w-lg text-gray-text">
            Optional extras you can add to any package. Pricing is one-time unless noted.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {addons.map((addon, i) => (
              <Reveal key={addon.name} delay={i * 70}>
                <ServiceCard
                  icon={addon.icon}
                  name={addon.name}
                  description={addon.description}
                  price={addon.price}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RETAINER */}
      <section className="py-20 md:py-28 bg-cream">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-xs font-bold uppercase tracking-widest mb-2 text-gold">
            Monthly Support
          </div>
          <h2 className="font-serif text-3xl md:text-4xl font-bold leading-tight tracking-tight mb-3 text-navy">
            Keep It Running
          </h2>
          <p className="text-base leading-relaxed mb-10 max-w-lg text-gray-text">
            Optional monthly maintenance so your site and automations always perform. Skip this and pay $150/hr for updates instead.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {retainers.map((r, i) => (
              <Reveal key={r.name} delay={i * 100} className="h-full">
              <div
                className={clsx(
                  "rounded-xl p-6 border transition-all duration-200 flex flex-col h-full",
                  r.highlight
                    ? "bg-navy border-gold"
                    : "bg-white border-gray-border hover:border-gold hover:shadow-[0_8px_24px_rgba(13,31,53,0.08)]"
                )}
              >
                <h3 className={clsx("font-bold text-base mb-1", r.highlight ? "text-white" : "text-navy")}>
                  {r.name}
                </h3>
                <div className="font-serif text-2xl font-bold mb-0.5 text-gold">
                  {r.price}
                </div>
                <p className={clsx("text-xs mb-5", r.highlight ? "text-white/40" : "text-[#9AA0B0]")}>
                  {r.period}
                </p>
                <ul className="flex flex-col gap-2 flex-1">
                  {r.features.map((f) => (
                    <li
                      key={f}
                      className={clsx("flex items-start gap-2 text-sm", r.highlight ? "text-white/70" : "text-gray-text")}
                    >
                      <span className="text-gold flex-shrink-0" aria-hidden="true">◆</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className={clsx(
                    "mt-6 block w-full py-2.5 rounded-lg text-sm font-semibold text-center transition-all duration-200",
                    r.highlight
                      ? "bg-gold text-navy hover:bg-gold-light"
                      : "border border-gold/30 text-gold hover:bg-gold hover:text-navy"
                  )}
                >
                  Select Plan →
                </Link>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 relative overflow-hidden bg-navy">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 80% at 50% 100%, rgba(201,146,42,0.1) 0%, transparent 70%)",
          }}
        />
        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <h2 className="font-serif text-3xl font-bold text-white leading-tight tracking-tight mb-3">
            Not Sure What You Need?
          </h2>
          <p className="text-sm mb-7 text-white/55">
            Book a free 20-minute call and we&apos;ll help you figure out exactly what you need — starting with a voice agent demo — no pressure, no pitch.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-lg font-bold text-sm bg-gold hover:bg-gold-light text-navy hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(201,146,42,0.3)] transition-all duration-200"
          >
            Book a Free Discovery Call →
          </Link>
        </div>
      </section>
    </>
  );
}
