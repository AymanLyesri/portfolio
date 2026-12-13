"use client";

import { useEffect, useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import { WorkItem } from "@/types/portfolio";
import { useTranslations } from "next-intl";

interface ProjectsProps {
  projects: WorkItem[];
}

export default function Projects({ projects }: ProjectsProps) {
  const t = useTranslations("projects");
  const [enrichedProjects, setEnrichedProjects] =
    useState<WorkItem[]>(projects);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjectData = async () => {
      setLoading(true);
      const projectsWithData = await Promise.all(
        projects.map(async (project) => {
          if (!project.githubUrl) return project;

          try {
            const response = await fetch(
              `/api/github?repo=${encodeURIComponent(project.githubUrl)}`
            );
            if (!response.ok) {
              console.error(`Failed to fetch data for ${project.githubUrl}`);
              return project;
            }

            const data = await response.json();

            return {
              ...project,
              title: data.title || project.title,
              description: data.description || project.description,
              stars: data.stars,
              liveUrl: data.liveUrl || project.liveUrl,
              readme: data.readme,
              technologies:
                data.topics?.length > 0
                  ? data.topics.map(
                      (t: string) => t.charAt(0).toUpperCase() + t.slice(1)
                    )
                  : project.technologies,
            };
          } catch (error) {
            console.error(
              `Error fetching data for ${project.githubUrl}:`,
              error
            );
            return project;
          }
        })
      );

      setEnrichedProjects(projectsWithData);
      setLoading(false);
    };

    fetchProjectData();
  }, [projects]);

  return (
    <section id="projects" className="snap-page px-4 sm:px-6">
      <div className="mx-auto w-full max-w-6xl shrink-0">
        <AnimatedSection>
          <SectionHeader index="04" title={t("title")} />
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
          {loading && (
            <div className="py-12 text-center">
              <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-accent border-r-transparent"></div>
              <p className="mt-4 font-mono text-xs uppercase text-muted">{t("loading")}</p>
            </div>
          )}

          <div className="grid items-start gap-4 pb-6 md:grid-cols-2">
            {enrichedProjects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 100}>
                <ProjectCard item={project} index={index} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
