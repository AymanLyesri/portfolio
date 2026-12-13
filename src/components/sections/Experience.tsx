import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";
import ExperienceRow from "@/components/ExperienceRow";
import { WorkItem } from "@/types/portfolio";
import { useTranslations } from "next-intl";

interface ExperienceProps {
  experiences: WorkItem[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const t = useTranslations("experience");

  return (
    <section id="experience" className="snap-page px-4 sm:px-6">
      <div className="mx-auto w-full max-w-6xl shrink-0">
        <AnimatedSection>
          <SectionHeader index="03" title={t("title")} />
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
          <div className="divide-y divide-line border-y border-line pb-2">
            {experiences.map((exp, index) => (
              <AnimatedSection key={exp.title} delay={index * 100}>
                <ExperienceRow item={exp} index={index} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
