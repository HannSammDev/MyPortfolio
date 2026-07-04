import React, { useEffect } from "react";
import { Image } from "primereact/image";
import AOS from "aos";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { FiArrowRight, FiMail } from "react-icons/fi";

const skills = ["ReactJS", "Tailwind CSS", "Firebase", "JavaScript", "UI Design"];

export const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <main id="home" className="theme-section">
      <section
        className="relative min-h-screen overflow-hidden pt-24"
        style={{
          background: "var(--hero-bg)",
        }}
      >
        <div className="mx-auto grid min-h-[calc(100vh-6rem)] max-w-6xl items-center gap-10 px-4 py-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-8">
          <div data-aos="fade-up" className="max-w-2xl text-center lg:text-left">
            <p className="section-kicker">Available for web development work</p>
            <h1 className="theme-text mt-4 text-4xl font-bold leading-tight sm:text-5xl lg:text-[3.35rem]">
              Hi, I&apos;m Sam. I build practical, polished web experiences.
            </h1>
            <p className="theme-muted mt-5 max-w-xl text-base leading-8 sm:text-lg lg:mx-0 mx-auto">
              Frontend-focused developer using React, Tailwind CSS, and
              Firebase to turn ideas into responsive websites and web systems.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <a
                href="#project"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--accent-strong)] px-5 py-3 text-sm font-bold text-[var(--accent-contrast)] transition hover:opacity-90"
              >
                View projects
                <FiArrowRight aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border-soft)] bg-[var(--surface-soft)] px-5 py-3 text-sm font-bold text-[var(--text-main)] transition hover:bg-[var(--surface-hover)]"
              >
                Contact me
                <FiMail aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2 lg:justify-start">
              {skills.map((tech) => (
                <span
                  key={tech}
                  className="theme-chip rounded-lg px-3 py-2 text-sm"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-center gap-3 lg:justify-start">
              <a
                href="https://www.linkedin.com/in/beleganio-hann-samm-a-22925b36a/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Sam's LinkedIn profile"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-soft)] text-[var(--accent)] transition hover:bg-[var(--accent-strong)] hover:text-[var(--accent-contrast)]"
              >
                <FaLinkedin className="text-2xl" aria-hidden="true" />
              </a>
              <a
                href="https://www.facebook.com/hannsamm.beleganio"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Sam's Facebook profile"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-soft)] text-[var(--accent)] transition hover:bg-[var(--accent-strong)] hover:text-[var(--accent-contrast)]"
              >
                <FaFacebookSquare className="text-2xl" aria-hidden="true" />
              </a>
              <a
                href="mailto:hannsammbeleganio@gmail.com"
                aria-label="Email Sam"
                className="inline-flex h-12 w-12 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-soft)] text-[var(--accent)] transition hover:bg-[var(--accent-strong)] hover:text-[var(--accent-contrast)]"
              >
                <BiLogoGmail className="text-2xl" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            data-aos="fade-left"
            className="mx-auto w-full max-w-[18rem] sm:max-w-xs lg:max-w-sm"
          >
            <div className="glass-panel rounded-lg p-3">
              <div className="overflow-hidden rounded-lg bg-[var(--tag-bg)]">
                <Image
                  src="./profile.jpg"
                  alt="Portrait of Hann Samm Beleganio"
                  preview
                  imageClassName="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[
                  ["2025", "Graduate"],
                  ["React", "Main stack"],
                  ["Cebu", "Philippines"],
                ].map(([value, label]) => (
                  <div key={label} className="rounded-lg bg-[var(--surface-soft)] px-2 py-2">
                    <p className="text-xs font-bold text-[var(--text-main)] sm:text-sm">
                      {value}
                    </p>
                    <p className="mt-1 text-[0.68rem] text-[var(--text-subtle)]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
