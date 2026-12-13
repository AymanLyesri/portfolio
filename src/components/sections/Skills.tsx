"use client";

import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";
import { Skill } from "@/types/portfolio";
import { useTranslations } from "next-intl";
import { useState } from "react";

interface SkillsProps {
  skills: Skill[];
}

export default function Skills({ skills }: SkillsProps) {
  const t = useTranslations("skills");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const groupedSkills = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const categoryLabels: Record<Skill["category"], string> = {
    language: t("categories.language"),
    framework: t("categories.framework"),
    tool: t("categories.tool"),
    database: t("categories.database"),
    cloud: t("categories.cloud"),
    other: "Other",
  };

  const filteredCategories = selectedCategory
    ? { [selectedCategory]: groupedSkills[selectedCategory] }
    : groupedSkills;

  return (
    <section id="skills" className="snap-page px-4 sm:px-6">
      <div className="mx-auto w-full max-w-6xl shrink-0">
        <AnimatedSection>
          <SectionHeader index="05" title={t("title")} />
        </AnimatedSection>

        <AnimatedSection delay={100}>
          <div className="mb-6 flex flex-wrap gap-4">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`border-b-2 py-1.5 min-h-6 font-mono text-xs uppercase transition-colors ${
                selectedCategory === null
                  ? "border-accent text-accent"
                  : "border-transparent text-muted hover:text-accent"
              }`}
            >
              {t("allSkills")}
            </button>
            {Object.entries(categoryLabels).map(([key, label]) => {
              if (!groupedSkills[key]) return null;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedCategory(key)}
                  className={`border-b-2 py-1.5 min-h-6 font-mono text-xs uppercase transition-colors ${
                    selectedCategory === key
                      ? "border-accent text-accent"
                      : "border-transparent text-muted hover:text-accent"
                  }`}
                >
                  {label}
                  <span className="ml-1 text-faint">({groupedSkills[key].length})</span>
                </button>
              );
            })}
          </div>
        </AnimatedSection>
      </div>

      <div
        data-snap-scroll
        tabIndex={0}
        role="region"
        aria-label={t("title")}
        className="snap-scroll"
      >
        <div className="mx-auto w-full max-w-6xl pb-6">
          {Object.entries(filteredCategories).map(([category, categorySkills], idx) => (
            <AnimatedSection key={category} delay={idx * 100} className="mb-8">
              <div className="mb-2 flex items-baseline gap-4">
                <h3 className="font-display text-xl text-foreground">
                  {categoryLabels[category as Skill["category"]] ?? category}
                </h3>
                <span className="font-mono text-xs text-faint">{categorySkills.length}</span>
                <span className="h-px flex-1 self-center bg-line" aria-hidden="true" />
              </div>
              <ul className="grid gap-x-10 sm:grid-cols-2">
                {categorySkills.map((skill) => (
                  <li
                    key={skill.name}
                    className="flex items-center justify-between border-b border-line py-2.5 font-mono text-sm text-foreground"
                  >
                    <span>{skill.name}</span>
                    <span className="text-accent" aria-hidden="true">—</span>
                  </li>
                ))}
              </ul>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
