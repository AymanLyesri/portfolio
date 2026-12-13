"use client";

import { WorkItem } from "@/types/portfolio";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ItemQuotes({ quotes }: { quotes?: WorkItem["quotes"] }) {
  const t = useTranslations("workItem");
  const [showAllQuotes, setShowAllQuotes] = useState(false);

  if (!quotes || quotes.length === 0) return null;

  return (
    <div className="relative mb-4 space-y-4">
      {quotes.slice(0, showAllQuotes ? quotes.length : 2).map((testimonial, idx) => (
        <blockquote key={idx} className="border-l-2 border-accent bg-panel-raised p-4">
          <svg className="mb-2 h-6 w-6 text-accent" fill="currentColor" viewBox="0 0 24 24">
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
          <p className="mb-3 text-sm italic leading-relaxed text-muted">"{testimonial.quote}"</p>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-foreground">{testimonial.name}</span>
            <span className="text-xs text-faint">{testimonial.role}</span>
          </div>
        </blockquote>
      ))}
      {quotes.length > 2 && (
        <div className="flex justify-center">
          <button
            onClick={() => setShowAllQuotes(!showAllQuotes)}
            className="flex items-center gap-1.5 border border-line px-4 py-2 font-mono text-xs uppercase text-muted transition-colors hover:border-accent hover:text-accent"
          >
            {showAllQuotes ? (
              <>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
                {t("showLess")}
              </>
            ) : (
              <>
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
                {t("showMore")} ({quotes.length - 2} {t("moreCount")})
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
