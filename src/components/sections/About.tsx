"use client";

import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";
import { useTranslations } from "next-intl";

export default function About() {
  const t = useTranslations("about");

  const paragraphs: string[] = [];
  const sentences = t("bio").split(". ");
  for (let idx = 0; idx < sentences.length; idx += 3) {
    const joined = sentences.slice(idx, idx + 3).join(". ");
    paragraphs.push(joined.endsWith(".") ? joined : `${joined}.`);
  }

  return (
    <section id="about" className="snap-page px-4 sm:px-6">
      <div className="mx-auto w-full max-w-6xl shrink-0">
        <AnimatedSection>
          <SectionHeader index="02" title={t("title")} />
        </AnimatedSection>
      </div>

      <div
        data-snap-scroll
        tabIndex={0}
        role="region"
        aria-label={t("title")}
        className="snap-scroll"
      >
        <div className="mx-auto w-full max-w-6xl">
          <AnimatedSection delay={200}>
            <div className="grid gap-8 pb-8 lg:grid-cols-12">
              <div className="relative lg:col-span-4">
                <span className="absolute left-0 top-0 z-10 h-10 w-10 border-l-2 border-t-2 border-accent" aria-hidden="true" />
                <img
                  src="https://avatars.githubusercontent.com/u/80812811?v=4"
                  alt="Profile"
                  className="aspect-[16/10] w-full border border-line object-cover object-center lg:aspect-[4/5]"
                />
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                {paragraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "font-display text-xl leading-snug text-foreground sm:text-2xl"
                        : "mt-6 border-t border-line pt-6 leading-relaxed text-muted"
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
