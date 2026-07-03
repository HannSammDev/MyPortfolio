import React, { useEffect } from "react";
import { Image } from "primereact/image";
import AOS from "aos";

export const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
    });
  }, []);
  return (
    <>
      {/* <div className="h-35"></div> */}

      <section id="about" className="bg-[#0a1628] overflow-hidden">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 sm:gap-3 mb-1 flex-wrap justify-center">
            <span className="h-1 w-8 sm:w-16 bg-blue-400 rounded-full"></span>
            <h2 className="mx-1 font-bold text-2xl sm:text-3xl lg:text-4xl text-white">
              About
            </h2>
            <span className="h-1 w-8 sm:w-16 bg-blue-400 rounded-full"></span>
          </div>
        </div>

        <div className="gap-6 sm:gap-8 items-center py-6 sm:py-8 px-4 mx-auto max-w-screen-lg xl:gap-16 md:grid md:grid-cols-2 sm:py-16 lg:px-6">
          <div
            className="flex justify-center md:justify-start"
            data-aos="fade-right"
          >
            <img
              className="w-100 max-w-full md:max-w-none h-auto rounded-3xl ring-2 ring-gray-300 dark:ring-gray-500 transition-transform duration-300 hover:-translate-y-1"
              src="./internpic.jpg"
              alt="dashboard image"
              preview
            />
          </div>

          <div className="mt-6 sm:mt-8 md:mt-0" data-aos="fade-left">
            <h2 className="mb-4 text-2xl sm:text-3xl lg:text-4xl tracking-tight font-extrabold text-blue-600">
              Web Developer – Frontend & Full Stack Solutions
            </h2>
            <p className="text-justify mb-6 font-light text-gray-300 text-sm sm:text-base md:text-lg">
              I'm Sam, a BS Information Technology graduate who has been
              building websites and web systems since college. My passion for
              development led me to a Software Developer Internship, where I
              delivered real solutions in a professional setting.
              <br />
              <br />
              Since graduating in 2025, I've kept building — driven by a genuine
              love for growth. I'm a developer who is hungry to learn, eager to
              build, and ready to make an impact.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center justify-center text-blue-400 bg-primary-700 hover:bg-primary-800 focus:ring-4 focus:ring-primary-300 font-medium rounded-lg text-xs sm:text-sm px-4 sm:px-5 py-2 sm:py-2.5 text-center dark:focus:ring-primary-900 mt-4"
            >
              Get started
              <svg
                className="ml-2 -mr-1 w-4 sm:w-5 h-4 sm:h-5"
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                ></path>
              </svg>
            </a>
          </div>
        </div>
      </section>
    </>
  );
};
