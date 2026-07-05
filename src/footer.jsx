import React from "react";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FiArrowUpRight } from "react-icons/fi";

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/beleganio-hann-samm-a-22925b36a/",
    icon: FaLinkedin,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/hannsamm.beleganio",
    icon: FaFacebookSquare,
  },
  {
    label: "Email",
    href: "mailto:hannsammbeleganio@gmail.com",
    icon: BiLogoGmail,
  },
];

export const Footer = () => {
  return (
    <footer id="contact" className="theme-section px-4 py-12">
      <div className="glass-panel mx-auto max-w-6xl rounded-lg p-6 sm:p-8">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="theme-text mt-3 text-2xl font-bold sm:text-3xl">
              Let&apos;s build something useful.
            </h2>
            <p className="theme-muted mt-3 max-w-xl text-sm leading-7">
              Send a message for portfolio feedback, collaboration, internship
              opportunities, or web development work.
            </p>
          </div>

          <a
            href="mailto:hannsammbeleganio@gmail.com"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--accent-strong)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] transition hover:opacity-90"
          >
            hannsammbeleganio@gmail.com
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--border-soft)] pt-6">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noopener noreferrer" : undefined
              }
              aria-label={`${link.label} contact link`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-soft)] text-[var(--text-main)] transition hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              {React.createElement(link.icon, {
                size: 21,
                "aria-hidden": true,
              })}
            </a>
          ))}
        </div>

        <p className="theme-subtle mt-8 text-sm">
          &copy; {new Date().getFullYear()} HS Dev. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
