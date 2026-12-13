"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("nav");
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;
      setIsScrolled(scrolled);

      const windowHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled_progress = (window.scrollY / windowHeight) * 100;
      setScrollProgress(scrolled_progress);

      const sections = ["home", "about", "experience", "projects", "skills", "contact"];
      const current = sections.find((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      setActiveSection(current || "");
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: t("about"), href: "#about" },
    { name: t("experience"), href: "#experience" },
    { name: t("projects"), href: "#projects" },
    { name: t("skills"), href: "#skills" },
    { name: t("contact"), href: "#contact" },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px]">
        <div
          className="h-full bg-accent transition-all duration-200 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
          isScrolled
            ? "border-b border-line bg-background/90 backdrop-blur"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <a
              href="#home"
              className="font-display text-lg tracking-wide text-foreground transition-colors hover:text-accent"
            >
              {t("portfolio")}
              <span className="text-accent">.</span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`relative h-16 px-2.5 lg:px-4 font-mono text-xs uppercase tracking-wide transition-colors ${
                      isActive
                        ? "border-b-2 border-accent text-accent"
                        : "border-b-2 border-transparent text-muted hover:text-accent"
                    }`}
                  >
                    <span className="flex h-full items-center gap-1.5">
                      <span className="hidden text-accent lg:inline">{String(index + 2).padStart(2, "0")}</span>
                      {item.name}
                    </span>
                  </a>
                );
              })}
            </div>

            <div className="hidden items-center gap-3 md:flex">
              <LanguageSwitcher />
              <a
                href="https://github.com/AymanLyesri/portfolio"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-muted transition-colors hover:text-accent"
                aria-label={t("viewSource")}
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://github.com/AymanLyesri/portfolio/stargazers"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-line bg-panel px-4 py-1.5 font-mono text-xs uppercase text-foreground transition-colors hover:border-accent hover:text-accent"
                aria-label={t("star")}
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="hidden lg:inline">{t("star")}</span>
              </a>
            </div>

            <button
              className="relative h-10 w-10 text-muted transition-colors hover:text-accent focus:outline-none md:hidden"
              onClick={toggleMobileMenu}
              aria-label="Toggle menu"
            >
              <div className="relative flex h-full w-full flex-col items-center justify-center gap-1.5">
                <span className={`block h-[1.5px] w-5 bg-current transition-all duration-500 ease-out ${isMobileMenuOpen ? "translate-y-[5px] rotate-45" : ""}`} />
                <span className={`block h-[1.5px] w-5 bg-current transition-all duration-500 ease-out ${isMobileMenuOpen ? "scale-0 opacity-0" : ""}`} />
                <span className={`block h-[1.5px] w-5 bg-current transition-all duration-500 ease-out ${isMobileMenuOpen ? "-translate-y-[5px] -rotate-45" : ""}`} />
              </div>
            </button>
          </div>
        </div>

        <div className={`overflow-hidden transition-all duration-700 ease-out md:hidden ${isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"}`}>
          <div className="border-t border-line bg-background/90 backdrop-blur">
            <div className="space-y-1 px-6 py-6">
              {navItems.map((item, index) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    className={`flex items-baseline gap-3 border-b border-line px-4 py-3 font-display text-xl transition-colors ${isActive ? "text-accent" : "text-foreground hover:text-accent"}`}
                    style={{
                      transitionDelay: `${index * 50}ms`,
                      opacity: isMobileMenuOpen ? 1 : 0,
                      transform: isMobileMenuOpen ? "translateY(0)" : "translateY(-10px)",
                    }}
                    onClick={closeMobileMenu}
                  >
                    <span className="font-mono text-xs text-accent">{String(index + 2).padStart(2, "0")}</span>
                    {item.name}
                  </a>
                );
              })}
              <div className="mt-4 flex flex-col gap-3 border-t border-line px-4 pt-4">
                <LanguageSwitcher />
                <div className="flex items-center gap-3">
                  <a
                    href="https://github.com/AymanLyesri/portfolio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 border border-line bg-panel px-4 py-2.5 font-mono text-xs uppercase text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    {t("source")}
                  </a>
                  <a
                    href="https://github.com/AymanLyesri/portfolio/stargazers"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 border border-line bg-panel px-4 py-2.5 font-mono text-xs uppercase text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    {t("star")}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
