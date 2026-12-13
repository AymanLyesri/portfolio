import AnimatedSection from "@/components/AnimatedSection";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("hero");

  return (
    <section id="home" className="snap-page overflow-hidden px-4 sm:px-6">
      <div
        data-snap-scroll
        tabIndex={0}
        role="region"
        aria-label={t("name")}
        className="snap-scroll w-full"
      >
        <div className="mx-auto grid min-h-full w-full max-w-6xl items-end gap-8 pb-10 lg:grid-cols-[1fr_auto] [@media(max-height:500px)]:gap-3 [@media(max-height:500px)]:pb-4">
          <div className="max-w-3xl">
            <AnimatedSection>
              <div className="mb-6 flex items-center gap-4" aria-hidden="true">
                <span className="font-mono text-sm text-accent">01</span>
                <span className="h-px w-24 bg-line" />
              </div>
              <h1 className="mb-4 font-display text-5xl leading-[.95] text-foreground sm:text-7xl lg:text-8xl [@media(max-height:500px)]:text-4xl">
                {t("name")}
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <h2 className="mb-4 font-display text-2xl italic text-accent sm:text-4xl [@media(max-height:500px)]:mb-2 [@media(max-height:500px)]:text-xl">
                {t("title")}
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <p className="mb-3 text-lg text-muted sm:text-xl [@media(max-height:500px)]:mb-1 [@media(max-height:500px)]:text-base">
                {t("subtitle")}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={600}>
              <p className="mb-8 max-w-xl text-muted [@media(max-height:500px)]:mb-3">
                {t("tagline")}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={800}>
              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center bg-accent px-8 py-3 font-semibold text-accent-ink transition-colors hover:bg-accent-hover"
                >
                  {t("getInTouch")}
                </a>
                <a
                  href="#projects"
                  className="inline-flex min-h-11 items-center border border-line px-8 py-3 font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  {t("viewProjects")}
                </a>
              </div>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={1000} className="hidden lg:block">
            <div className="flex flex-col items-center gap-4">
              <span className="font-mono text-xs text-faint [@media(max-height:500px)]:hidden">01 / 06</span>
              <span className="h-24 w-px bg-line" aria-hidden="true" />
              <a
                href="#about"
                className="inline-block animate-bounce text-muted transition-colors hover:text-accent"
              >
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={1000} className="lg:hidden">
            <div className="flex justify-end">
              <a
                href="#about"
                className="inline-block animate-bounce text-muted transition-colors hover:text-accent"
              >
                <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
