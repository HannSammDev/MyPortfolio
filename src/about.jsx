import React, { useEffect } from "react";
import AOS from "aos";
import { FiMail } from "react-icons/fi";

const highlights = [
  "BS Information Technology graduate, 2025",
  "Software Developer Internship experience",
  "Responsive websites and web systems",
];

export const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 700,
      once: true,
      offset: 80,
    });
  }, []);

  return (
    <section id="about" className="section-shell bg-[#0b1829]">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:items-center">
        <div data-aos="fade-right" className="order-2 lg:order-1">
          <div className="mx-auto max-w-sm overflow-hidden rounded-lg border border-white/10 bg-white/5 p-3 lg:max-w-none">
            <img
              className="aspect-[4/5] w-full rounded-lg object-cover object-top"
              src="./internpic.jpg"
              alt="Sam during software developer internship work"
            />
          </div>
        </div>

        <div data-aos="fade-left" className="order-1 lg:order-2">
          <p className="section-kicker">About me</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">
            Frontend developer with a practical full-stack mindset
          </h2>
          <p className="mt-5 text-sm leading-7 text-slate-300 sm:text-base">
            I&apos;m Sam, a BS Information Technology graduate who has been
            building websites and web systems since college. My Software
            Developer Internship helped me turn classroom practice into real
            project delivery, collaboration, and user-focused decisions.
          </p>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">
            Since graduating in 2025, I&apos;ve continued improving my React,
            Tailwind CSS, Firebase, and UI design skills. I like building
            interfaces that are easy to understand, responsive on small screens,
            and direct about what the user can do next.
          </p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {highlights.map((item) => (
              <li
                key={item}
                className="rounded-lg border border-white/10 bg-white/5 p-4 text-sm font-semibold leading-6 text-slate-200"
              >
                {item}
              </li>
            ))}
          </ul>

          <a
            href="mailto:hannsammbeleganio@gmail.com"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-sky-300"
          >
            Email me
            <FiMail aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
