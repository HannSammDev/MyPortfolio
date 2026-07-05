import React, { useState } from "react";
import {
  ArrowRight,
  Briefcase,
  Check,
  Globe,
  LayoutTemplate,
  MapPin,
  Rocket,
} from "lucide-react";

const demos = {
  geo: {
    label: "Local page",
    icon: MapPin,
    eyebrow: "Cebu City, Philippines",
    title: "Business consulting for Cebu-based teams",
    description:
      "A location-focused page structure with immediate relevance, local proof, and clear next actions.",
    action: "Book consultation",
    stats: [
      ["240+", "Local clients"],
      ["8 yrs", "In Cebu"],
      ["2 hrs", "Avg. reply"],
    ],
  },
  svc: {
    label: "Service page",
    icon: Briefcase,
    eyebrow: "Web development",
    title: "Custom website design and development",
    description:
      "A service layout that explains value, packages, and included deliverables without making visitors hunt.",
    action: "Request quote",
    stats: [
      ["Mobile", "Responsive"],
      ["SEO", "Ready"],
      ["30 days", "Support"],
    ],
  },
  lp: {
    label: "Landing page",
    icon: Rocket,
    eyebrow: "Limited launch slots",
    title: "Get a professional website in 5 business days",
    description:
      "A conversion-focused page with one main promise, visible trust signals, and repeated calls to action.",
    action: "Claim spot",
    stats: [
      ["5 days", "Delivery"],
      ["98%", "Satisfaction"],
      ["120+", "Sites launched"],
    ],
  },
};

const services = [
  {
    icon: LayoutTemplate,
    title: "Landing pages",
    desc: "Fast, focused pages for campaigns and lead capture.",
  },
  {
    icon: Globe,
    title: "Business sites",
    desc: "Responsive multi-page websites with contact flows.",
  },
  {
    icon: Check,
    title: "Launch support",
    desc: "SEO basics, deployment, and post-launch fixes.",
  },
];

export const Landingpage = () => {
  const [active, setActive] = useState("geo");
  const page = demos[active];
  const PageIcon = page.icon;

  return (
    <main className="theme-section min-h-screen px-4 py-8">
      <div className="mx-auto max-w-4xl">
        <a
          href="/"
          className="theme-muted mb-6 inline-flex text-sm font-semibold hover:text-[var(--text-main)]"
        >
          Back to portfolio
        </a>

        <div className="mb-6">
          <p className="section-kicker">Portfolio showcase</p>
          <h1 className="theme-text mt-2 text-3xl font-bold">Page type demos</h1>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 border-b border-[var(--border-soft)] pb-3">
          {Object.entries(demos).map(([id, item]) => {
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
                  active === id
                    ? "bg-[var(--accent-strong)] text-[var(--accent-contrast)]"
                    : "bg-[var(--surface-soft)] text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-main)]"
                }`}
              >
                {React.createElement(item.icon, {
                  size: 16,
                  "aria-hidden": true,
                })}
                {item.label}
              </button>
            );
          })}
        </div>

        <section className="theme-card rounded-lg p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <span className="theme-tag inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold">
                <PageIcon size={14} aria-hidden="true" />
                {page.eyebrow}
              </span>
              <h2 className="theme-text mt-5 max-w-xl text-3xl font-bold leading-tight">
                {page.title}
              </h2>
              <p className="theme-muted mt-4 max-w-2xl text-sm leading-7">
                {page.description}
              </p>
              <button className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[var(--accent-strong)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] transition hover:opacity-90">
                {page.action}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 md:w-64 md:grid-cols-1">
              {page.stats.map(([value, label]) => (
                <div key={label} className="theme-card rounded-lg p-4">
                  <p className="theme-text text-xl font-bold">{value}</p>
                  <p className="theme-subtle mt-1 text-xs">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="theme-card rounded-lg p-5"
            >
              {React.createElement(service.icon, {
                className: "text-[var(--accent)]",
                size: 22,
                "aria-hidden": true,
              })}
              <h3 className="theme-text mt-4 text-sm font-bold">
                {service.title}
              </h3>
              <p className="theme-muted mt-2 text-sm leading-6">
                {service.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};
