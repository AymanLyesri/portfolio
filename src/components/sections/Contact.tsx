"use client";

import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";
import { SocialLink } from "@/types/portfolio";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface ContactProps {
  email: string;
  socialLinks: SocialLink[];
  footerName: string;
  footerRights: string;
}

const iconMap: Record<string, React.ReactElement> = {
  github: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  ),
  linkedin: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
  twitter: (
    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  ),
};

export default function Contact({ email, socialLinks, footerName, footerRights }: ContactProps) {
  const t = useTranslations("contact");
  const [emailCopied, setEmailCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(email);
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section id="contact" className="snap-page px-4 sm:px-6">
      <div className="mx-auto w-full max-w-5xl shrink-0">
        <AnimatedSection>
          <SectionHeader index="06" title={t("title")} />
        </AnimatedSection>
      </div>

      <div
        data-snap-scroll
        tabIndex={0}
        role="region"
        aria-label={t("title")}
        className="snap-scroll"
      >
        <div className="mx-auto w-full max-w-5xl">
          <div className="grid gap-10 pb-8 lg:grid-cols-[1.4fr_1fr]">
            <AnimatedSection delay={200}>
              <h3 className="mb-4 font-display text-2xl text-foreground">{t("readyToStart")}</h3>
              <p className="mb-8 max-w-md leading-relaxed text-muted">{t("description")}</p>
              <a
                href={`mailto:${email}`}
                className="group block break-all font-display text-2xl text-foreground transition-colors hover:text-accent sm:text-4xl"
              >
                {email}
              </a>
              <button
                onClick={copyEmail}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 border border-line px-5 py-2.5 font-mono text-xs uppercase text-foreground transition-colors hover:border-accent hover:text-accent"
              >
                {emailCopied ? (
                  <>
                    <svg className="h-5 w-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-accent">{t("copied")}</span>
                  </>
                ) : (
                  <>
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    <span>{t("copyEmail")}</span>
                  </>
                )}
              </button>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <h3 className="mb-4 font-display text-2xl text-foreground">{t("connectOnSocial")}</h3>
              <p className="mb-6 leading-relaxed text-muted">{t("followText")}</p>
              <div>
                {socialLinks.map((link, index) => (
                  <AnimatedSection key={link.name} delay={400 + index * 100}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-social-row
                      className="group flex items-center justify-between border-b border-line py-4 text-muted transition-colors hover:text-accent"
                    >
                      <span className="flex items-center gap-3">
                        <span className="text-foreground transition-colors group-hover:text-accent">
                          {iconMap[link.icon] || iconMap.github}
                        </span>
                        <span className="font-mono text-xs uppercase tracking-wide">{link.name}</span>
                        <span className="text-sm normal-case text-faint">@{link.url.split("/").pop()}</span>
                      </span>
                      <svg
                        className="h-5 w-5 transition-transform group-hover:translate-x-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </a>
                  </AnimatedSection>
                ))}
              </div>
              <p className="mt-8 border-t border-line pt-6 text-sm text-muted">{t("responseTime")}</p>
            </AnimatedSection>
          </div>
        </div>
      </div>

      <footer className="shrink-0 border-t border-line pl-16 pr-4 py-4 text-center text-xs text-muted sm:px-4">
        © {new Date().getFullYear()} {footerName}. {footerRights}
      </footer>
    </section>
  );
}
