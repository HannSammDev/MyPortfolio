import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import "animate.css";

const technologyList = [
  {
    label: "ReactJS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    category: "Frontend",
  },
  {
    label: "JavaScript",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
    category: "Language",
  },
  {
    label: "Tailwind CSS",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    category: "Styling",
  },
  {
    label: "Bootstrap",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg",
    category: "Styling",
  },
  {
    label: "Firebase",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-plain.svg",
    category: "Backend",
  },
  {
    label: "Ant Design",
    src: "https://images.seeklogo.com/logo-png/38/1/ant-design-logo-png_seeklogo-380495.png",
    category: "UI System",
  },
  {
    label: "HTML5",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
    category: "Markup",
  },
  {
    label: "CSS3",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
    category: "Styling",
  },
  {
    label: "Node.js",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    category: "Runtime",
  },
  {
    label: "Git",
    src: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg",
    category: "Workflow",
  },
];

export const Technologies = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: false,
      offset: 80,
    });
  }, []);

  return (
    <section id="technologies" className="section-shell theme-section-alt">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="section-kicker">Skills and tools</p>
          <h2 className="theme-text mt-3 text-3xl font-bold sm:text-4xl">
            Technologies I use to build reliable interfaces
          </h2>
          <p className="theme-muted mt-4 text-sm leading-7 sm:text-base">
            A focused toolkit for responsive layouts, interactive React
            components, Firebase-backed workflows, and clean deployment-ready
            UI.
          </p>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {technologyList.map((tech) => (
            <div
              key={tech.label}
              data-aos="fade-up"
              className="theme-card group rounded-lg p-4 transition hover:-translate-y-1 hover:border-[var(--accent)] hover:bg-[var(--surface-hover)]"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--surface-soft)]">
                  <img
                    alt={`${tech.label} logo`}
                    src={tech.src}
                    className="h-8 w-8 object-contain transition duration-300 group-hover:scale-110"
                  />
                </span>
                <div className="min-w-0">
                  <p className="theme-text truncate text-sm font-bold">
                    {tech.label}
                  </p>
                  <p className="theme-subtle mt-1 text-xs">{tech.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
