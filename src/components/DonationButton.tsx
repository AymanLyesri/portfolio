"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslations } from "next-intl";

const DONATION_ORIGIN = "https://donations-aymanlyesri.vercel.app";

export default function DonationButton() {
  const t = useTranslations("donation");
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const previousFocusRef = useRef<Element | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleClose = useCallback(() => {
    setOpen(false);
    const previousFocus = previousFocusRef.current;
    if (previousFocus instanceof HTMLElement) {
      previousFocus.focus();
    }
    previousFocusRef.current = null;
  }, []);

  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleEscape);
      // Restore focus on unmount-while-open too (handleClose already cleared
      // the ref on its path, so this is a no-op there) (D1-partial).
      const previousFocus = previousFocusRef.current;
      if (
        previousFocus instanceof HTMLElement &&
        document.contains(previousFocus)
      ) {
        previousFocus.focus();
      }
      previousFocusRef.current = null;
    };
  }, [open, handleClose]);

  const handleOpen = () => {
    previousFocusRef.current = document.activeElement;
    setOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleOpen}
        aria-label={t("label")}
        className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex min-h-11 min-w-11 items-center justify-center rounded-none border border-line bg-panel text-foreground transition-colors hover:border-foreground hover:bg-panel-raised focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
      >
        <svg
          aria-hidden="true"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          viewBox="0 0 24 24"
        >
          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
        </svg>
      </button>

      {mounted &&
        open &&
        createPortal(
          <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4 backdrop-blur"
            onClick={handleClose}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={t("label")}
              className="relative w-full max-w-[500px] border border-line bg-background"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                ref={closeRef}
                type="button"
                onClick={handleClose}
                aria-label={t("close")}
                className="absolute top-3 right-3 z-10 flex min-h-11 min-w-11 items-center justify-center rounded-none border border-line bg-panel text-foreground transition-colors hover:border-foreground hover:bg-panel-raised focus-visible:outline-2 focus-visible:outline-foreground focus-visible:outline-offset-2"
              >
                <svg
                  aria-hidden="true"
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <iframe
                src="https://donations-aymanlyesri.vercel.app/widget?theme=dark"
                title={t("label")}
                allow="clipboard-write"
                className="block h-[80svh] max-h-[800px] w-full border-0 bg-black"
                style={{ colorScheme: "dark" }}
                onLoad={(e) => {
                  e.currentTarget.contentWindow?.postMessage(
                    { type: "SET_THEME", theme: "dark" },
                    DONATION_ORIGIN,
                  );
                }}
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
