"use client";

import { WorkItem } from "@/types/portfolio";
import { useState } from "react";
import ReadmeModal from "./ReadmeModal";
import ProjectScreenshot from "./ProjectScreenshot";
import ItemQuotes from "./ItemQuotes";
import ItemLinks from "./ItemLinks";

interface ProjectCardProps {
  item: WorkItem;
  index: number;
}

export default function ProjectCard({ item, index }: ProjectCardProps) {
  const [showReadme, setShowReadme] = useState(false);

  return (
    <article className="relative overflow-hidden border border-line bg-panel">
      {item.liveUrl && <ProjectScreenshot url={item.liveUrl} projectTitle={item.title} className="[&>a]:rounded-none [&>a]:border-x-0 [&>a]:border-t-0" />}
      <div className="p-5">
        <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
              {item.stars !== undefined && (
                <div className="flex items-center gap-1 text-accent">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <span className="font-mono text-sm">{item.stars}</span>
                </div>
              )}
            </div>
            <p className="font-mono text-xs uppercase tracking-wide text-muted">{item.organization}</p>
          </div>
          <span className="font-mono text-xs text-faint md:text-right">{item.date}</span>
        </div>

        <p className="relative mb-4 text-sm leading-relaxed text-muted">{item.description}</p>

        {item.highlights && item.highlights.length > 0 && (
          <ul className="relative mb-4 space-y-2">
            {item.highlights.map((highlight, idx) => (
              <li key={idx} className="flex items-start text-sm text-muted">
                <span className="mr-3 mt-0.5 text-accent" aria-hidden="true">—</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        )}

        <ItemQuotes quotes={item.quotes} />

        <div className="relative mb-4 flex flex-wrap gap-2">
          {item.technologies.map((tech) => (
            <span key={tech} className="border border-line px-2.5 py-1 font-mono text-xs text-muted">
              {tech}
            </span>
          ))}
        </div>

        <ItemLinks item={item} onReadmeOpen={() => setShowReadme(true)} />
      </div>

      {item.readme && (
        <ReadmeModal
          isOpen={showReadme}
          onClose={() => setShowReadme(false)}
          readme={item.readme}
          projectTitle={item.title}
        />
      )}
    </article>
  );
}
