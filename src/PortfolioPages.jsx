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
    <main className="min-h-screen bg-slate-50 px-4 py-8 text-slate-900">
      <div className="mx-auto max-w-4xl">
        <a
          href="/"
          className="mb-6 inline-flex text-sm font-semibold text-slate-600 hover:text-slate-950"
        >
          Back to portfolio
        </a>

        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-sky-700">
            Portfolio showcase
          </p>
          <h1 className="mt-2 text-3xl font-bold">Page type demos</h1>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {Object.entries(demos).map(([id, item]) => {
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActive(id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition ${
                  active === id
                    ? "bg-slate-950 text-white"
                    : "bg-white text-slate-600 hover:bg-slate-100"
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

        <section className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-slate-200 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
            <div>
              <span className="inline-flex items-center gap-2 rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-bold text-sky-800">
                <PageIcon size={14} aria-hidden="true" />
                {page.eyebrow}
              </span>
              <h2 className="mt-5 max-w-xl text-3xl font-bold leading-tight">
                {page.title}
              </h2>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
                {page.description}
              </p>
              <button className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-lg bg-sky-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-sky-800">
                {page.action}
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 md:w-64 md:grid-cols-1">
              {page.stats.map(([value, label]) => (
                <div key={label} className="rounded-lg bg-slate-50 p-4">
                  <p className="text-xl font-bold">{value}</p>
                  <p className="mt-1 text-xs text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              {React.createElement(service.icon, {
                className: "text-sky-700",
                size: 22,
                "aria-hidden": true,
              })}
              <h3 className="mt-4 text-sm font-bold">{service.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {service.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
};
