import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";
import WorkItemCard from "@/components/WorkItemCard";
import { WorkItem } from "@/types/portfolio";
import { useTranslations } from "next-intl";

interface ExperienceProps {
  experiences: WorkItem[];
}

export default function Experience({ experiences }: ExperienceProps) {
  const t = useTranslations("experience");

  return (
    <section id="experience" className="snap-page px-4 sm:px-6">
      <div className="shrink-0 w-full max-w-6xl mx-auto">
        <AnimatedSection>
          <SectionHeader title={t("title")} subtitle="" />
        </AnimatedSection>
      </div>

      <div
        data-snap-scroll
        tabIndex={0}
        role="region"
        aria-label={t("title")}
        className="snap-scroll"
      >
        <div className="w-full max-w-6xl mx-auto">
        <div className="grid gap-4 lg:grid-cols-2">
          {experiences.map((exp, index) => (
            <AnimatedSection delay={index * 100}>
              <WorkItemCard item={exp} type="experience" />
            </AnimatedSection>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
