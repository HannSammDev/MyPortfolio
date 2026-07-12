import { FiMenu, FiMoon, FiSun, FiX } from "react-icons/fi";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { useTheme } from "./Darktheme/DarkTheme";

const navItems = [
  { href: "#home", label: "Home" },
  { href: "#technologies", label: "Skills" },
  { href: "#project", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const MainPage = () => {
  const { hash } = useLocation();
  const { darkMode, toggleDark } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(hash || "#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 70);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (hash) {
      setActiveSection(hash);
    }
  }, [hash]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(`#${visibleEntry.target.id}`);
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: [0.15, 0.35, 0.6],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a href="#home" className="skip-link">
        Skip to main content
      </a>
      <header className="fixed inset-x-0 top-0 z-50">
        <nav
          aria-label="Primary navigation"
          className={`border-b transition-all duration-300 ${
            isScrolled
              ? "border-[var(--border-soft)] bg-[var(--nav-bg)] shadow-lg shadow-slate-950/10 backdrop-blur-xl"
              : "border-transparent bg-[var(--nav-soft-bg)] backdrop-blur-md"
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-8">
            <a
              href="#home"
              onClick={() => setIsOpen(false)}
              className="flex min-w-0 flex-col"
              aria-label="HS Dev home"
            >
              <span className="text-lg font-bold text-[var(--text-main)]">
                HS Dev
              </span>
              <span className="text-xs font-medium text-[var(--accent)]">
                Web Developer
              </span>
            </a>

            <div className="flex items-center gap-3 lg:hidden">
              <button
                type="button"
                onClick={toggleDark}
                className="theme-toggle"
                aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
                aria-pressed={darkMode}
              >
                <span className="theme-toggle__thumb">
                  {darkMode ? <FiMoon /> : <FiSun />}
                </span>
                {darkMode ? (
                  <FiSun className="theme-toggle__icon" aria-hidden="true" />
                ) : (
                  <FiMoon className="theme-toggle__icon" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={() => setIsOpen((open) => !open)}
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-soft)] bg-[var(--surface-soft)] text-[var(--text-main)] transition hover:bg-[var(--surface-hover)]"
                aria-expanded={isOpen}
                aria-controls="primary-menu"
                aria-label={
                  isOpen ? "Close navigation menu" : "Open navigation menu"
                }
              >
                {isOpen ? (
                  <FiX className="h-6 w-6" />
                ) : (
                  <FiMenu className="h-6 w-6" />
                )}
              </button>
            </div>

            <div
              id="primary-menu"
              className={`absolute left-4 right-4 top-[68px] rounded-lg border border-[var(--border-soft)] bg-[var(--nav-bg)] p-3 shadow-2xl shadow-slate-950/20 backdrop-blur-xl transition lg:static lg:block lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
                isOpen ? "block" : "hidden"
              }`}
            >
              <ul className="flex flex-col gap-1 text-sm font-semibold lg:flex-row lg:items-center lg:gap-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.href;

                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`block rounded-lg px-4 py-3 transition lg:py-2 hover:text-black ${
                          isActive
                            ? "bg-[var(--active-bg)] text-[var(--active-text)]"
                            : "text-[var(--text-muted)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-main)]"
                        }`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
                <li className="hidden lg:block">
                  <button
                    type="button"
                    onClick={toggleDark}
                    className="theme-toggle ml-2"
                    aria-label={`Switch to ${darkMode ? "light" : "dark"} mode`}
                    aria-pressed={darkMode}
                  >
                    <span className="theme-toggle__thumb">
                      {darkMode ? <FiMoon /> : <FiSun />}
                    </span>
                    {darkMode ? (
                      <FiSun className="theme-toggle__icon" aria-hidden="true" />
                    ) : (
                      <FiMoon className="theme-toggle__icon" aria-hidden="true" />
                    )}
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};
