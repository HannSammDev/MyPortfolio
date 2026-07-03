import React from "react";
import { Image } from "primereact/image";
import AOS from "aos";
import { useEffect } from "react";
import { FaFacebookSquare, FaLinkedin } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";

export const Home = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
    });
  }, []);

  return (
    <>
      <div className="h-7 bg-slate-950/80 border-slate-800 text-white"></div>
      <section
        id="home"
        className="min-h-screen bg-slate-950 text-white overflow-hidden"
        style={{
          background: `
          radial-gradient(circle at top left, rgba(56, 189, 248, 0.18), transparent 28%),
          radial-gradient(circle at bottom right, rgba(168, 85, 247, 0.16), transparent 32%),
          linear-gradient(135deg, #020617 0%, #152236 45%, #1f3b80 100%)`,
        }}
      >
        <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-4 py-10 lg:px-8">
          <div className="grid gap-6 sm:gap-8 lg:gap-10 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div
              data-aos="fade-left"
              className="order-1 lg:order-2 relative mx-auto flex w-full max-w-xs sm:max-w-sm md:max-w-md items-center justify-center"
            >
              <div className="absolute -left-4 sm:-left-8 top-2 sm:top-4 h-32 w-32 sm:h-40 sm:w-40 rounded-full bg-sky-500/10 blur-3xl" />
              <div className="absolute -right-3 sm:-right-6 bottom-4 sm:bottom-8 h-32 w-32 sm:h-44 sm:w-44 rounded-full bg-fuchsia-500/10 blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-slate-700 bg-slate-950/80 mt-3 p-3 sm:p-4 md:p-6 shadow-2xl shadow-slate-950/40">
                <div className="relative mx-auto h-[200px] w-[200px] sm:h-[260px] sm:w-[260px] md:h-80 md:w-80 overflow-hidden rounded-full border-4 border-slate-800 bg-slate-900 shadow-xl shadow-sky-500/20">
                  <Image
                    src="./profile.jpg"
                    alt="Profile photo of Sam"
                    preview
                    imageClassName="h-full w-full object-cover"
                  />
                </div>
                <div className="mt-4 sm:mt-6 rounded-3xl bg-slate-900/80 p-3 sm:p-4 text-center shadow-inner shadow-slate-950/50 sm:px-5 sm:py-5">
                  <p className="text-xs sm:text-sm uppercase tracking-[0.3em] text-slate-400">
                    Web Developer
                  </p>
                  <p className="mt-2 sm:mt-3 text-sm sm:text-lg font-semibold text-slate-100">
                    React · Tailwind · Firebase
                  </p>
                </div>
              </div>
            </div>

            <div
              data-aos="fade-right"
              className="order-2 lg:order-1 space-y-4 sm:space-y-6 text-center lg:text-left"
            >
              <div className="inline-flex items-center justify-center gap-2 sm:gap-3 rounded-full bg-white/10 px-3 sm:px-4 py-2 text-xs sm:text-sm text-sky-200 shadow-sm shadow-sky-500/10 lg:justify-start">
                <span className="h-1.5 w-8 sm:w-12 rounded-full bg-sky-400"></span>
                <span className="truncate">
                  Web Development • React • Tailwind • Firebase
                </span>
              </div>
              <div>
                <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-slate-100">
                  Hi, I'm <span className="text-sky-300">Sam</span>
                </h1>
                <p className="mt-4 max-w-xl text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 text-slate-300">
                  I build clean, modern websites with powerful front-end
                  experiences using React, Tailwind, and Firebase.
                </p>
              </div>
              <div className="grid gap-2 sm:gap-3 md:grid-cols-3 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  "ReactJS",
                  "Tailwind",
                  "Firebase",
                  "JavaScript",
                  "UI Design",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="rounded-2xl border border-slate-700 bg-slate-900/70 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm text-slate-200 shadow-sm shadow-slate-900/50 "
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
                <a
                  href="https://www.linkedin.com/in/beleganio-hann-samm-a-22925b36a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-sky-500 bg-slate-900/40 text-sky-300 transition hover:border-sky-300 hover:bg-sky-500 hover:text-white"
                >
                  <FaLinkedin className="text-2xl" />
                </a>
                <a
                  href="https://www.facebook.com/hannsamm.beleganio"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-slate-600 bg-slate-900/40 text-slate-300 transition hover:border-blue-500 hover:bg-blue-500 hover:text-white"
                >
                  <FaFacebookSquare className="text-2xl" />
                </a>
                <a
                  href="mailto:hannsammbeleganio@gmail.com"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-rose-500 bg-slate-900/40 text-rose-300 transition hover:border-rose-400 hover:bg-rose-500 hover:text-white"
                >
                  <BiLogoGmail className="text-2xl" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
