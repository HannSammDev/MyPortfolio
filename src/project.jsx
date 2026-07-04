import React, { useEffect } from "react";
import { Image } from "primereact/image";
import AOS from "aos";
import { FiExternalLink } from "react-icons/fi";

const projectData = [
  {
    title: "Bluewaves Web Portal",
    image: "./project.png",
    description:
      "A client-facing portal that presents services clearly and helps visitors connect with the business quickly.",
    tech: ["ReactJS", "JavaScript", "Bootstrap", "FontAwesome", "Firebase"],
    built: "React + Bootstrap",
    status: "Concept",
  },
  {
    title: "Demprint's ERP",
    image: "./demprint.png",
    description:
      "A custom ERP dashboard for internal operations, responsive workflows, and modular admin components.",
    tech: ["NextJS", "JavaScript", "Tailwind", "MongoDB", "Ant Design Icons"],
    liveUrl: "https://demprints.vercel.app/",
    built: "Next + Tailwind",
    status: "Live",
  },
  {
    title: "Web-based Task Manager",
    image: "./tsk.png",
    description:
      "A task management application designed to help teams organize, prioritize, and track work efficiently.",
    tech: ["ReactJS", "JavaScript", "Tailwind", "React Icons", "Firebase"],
    liveUrl: "https://webbase-task-management.vercel.app/",
    built: "React + Tailwind",
    status: "Live",
  },
  {
    title: "Clinic Appointment Booking System",
    image: "./healthcare.png",
    description:
      "HealthFirst Clinic concept for booking appointments, finding branches, and accessing medical services.",
    tech: ["ReactJS", "JavaScript", "Tailwind", "Firebase"],
    built: "React + Tailwind",
    status: "Coming soon",
  },
];

export const Project = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section
      id="project"
      className="section-shell bg-[#07111f]  theme-section-alt"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 grid gap-4 lg:grid-cols-[0.85fr_1fr] lg:items-end">
          <div>
            <p className="section-kicker">Selected work</p>
            <h2 className="theme-text mt-3 text-3xl font-bold text-white sm:text-4xl">
              Projects with clear goals and usable interfaces
            </h2>
          </div>
          <p className="theme-muted text-sm leading-7 text-slate-300 sm:text-base lg:text-right">
            Built with responsive layouts, direct navigation, and component
            patterns that keep real users oriented.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {projectData.map((project) => (
            <article
              key={project.title}
              className=" group overflow-hidden rounded-lg border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-sky-300/45 hover:bg-white/8"
              data-aos="fade-up"
            >
              <div className="relative overflow-hidden bg-slate-900">
                <Image
                  preview
                  alt={`${project.title} screenshot`}
                  src={project.image}
                  imageClassName="aspect-[16/10] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-4 top-4 rounded-lg bg-slate-950/80 px-3 py-1 text-xs font-bold text-sky-200 backdrop-blur">
                  {project.status}
                </span>
              </div>

              <div className="p-5">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="theme-text text-xl font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                      {project.built}
                    </p>
                  </div>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target={project.liveUrl === "#" ? undefined : "_blank"}
                      rel={
                        project.liveUrl === "#"
                          ? undefined
                          : "noopener noreferrer"
                      }
                      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-sky-300/35 px-3 py-2 text-sm font-bold text-sky-200 transition hover:bg-sky-300 hover:text-slate-950"
                    >
                      View live
                      <FiExternalLink aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex min-h-10 items-center justify-center rounded-lg border border-white/10 px-3 py-2 text-sm font-bold text-slate-400">
                      Soon
                    </span>
                  )}
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg bg-slate-950/60 px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
