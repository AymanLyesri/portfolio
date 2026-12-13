import { WorkItem } from "@/types/portfolio";
import ItemQuotes from "./ItemQuotes";
import ItemLinks from "./ItemLinks";

interface ExperienceRowProps {
  item: WorkItem;
  index: number;
}

export default function ExperienceRow({ item, index }: ExperienceRowProps) {
  return (
    <article className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
      <div>
        <p className="font-mono text-sm text-accent">{String(index + 1).padStart(2, "0")}</p>
        <p className="mt-2 font-mono text-xs uppercase text-faint">{item.date}</p>
      </div>
      <div>
        <h3 className="font-display text-2xl text-foreground">{item.title}</h3>
        <p className="mt-1 font-mono text-xs uppercase tracking-wide text-accent">{item.organization}</p>
        <p className="relative mb-4 mt-3 text-sm leading-relaxed text-muted">{item.description}</p>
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
        <ItemLinks item={item} />
      </div>
    </article>
  );
}
