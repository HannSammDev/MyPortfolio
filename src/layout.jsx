import React from "react";
import { ScrollTop } from "primereact/scrolltop";
import { MainPage } from "./header";
import { Home } from "./homepage";
import { Technologies } from "./technologies";
import { Project } from "./project";
import { About } from "./about";
import { Footer } from "./footer";

export const Layout = () => {
  return (
    <>
      <ScrollTop
        className="flex items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-strong)] text-[var(--text-main)] shadow-lg"
        style={{
          width: "2.75rem",
          height: "2.75rem",
          right: "1rem",
          bottom: "1rem",
        }}
      />
      <MainPage />
      <Home />
      <Technologies />
      <Project />
      <About />
      <Footer />
    </>
  );
};
