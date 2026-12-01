"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { profile } from "@/data/profile";

interface ResumeDialogContextValue {
  openResume: () => void;
}

const ResumeDialogContext = createContext<ResumeDialogContextValue>({
  openResume: () => {},
});

export function useResumeDialog() {
  return useContext(ResumeDialogContext);
}

export function ResumeDialogProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <ResumeDialogContext.Provider value={{ openResume: () => setOpen(true) }}>
      {children}
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            role="presentation"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="resume-request-title"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.15 }}
              className="relative w-full max-w-md border-2 border-foreground bg-surface p-6 shadow-[8px_10px_0_var(--accent)] sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center text-muted hover:text-foreground"
                aria-label="Close"
              >
                <X size={16} />
              </button>
              <p className="font-mono text-[10px] uppercase tracking-[.22em] text-accent">Resume</p>
              <p id="resume-request-title" className="mt-4 text-base leading-relaxed text-foreground">
                Please email {profile.name} at{" "}
                <a href={`mailto:${profile.email}`} className="font-medium text-accent underline underline-offset-2">
                  {profile.email}
                </a>
                .
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={`mailto:${profile.email}`} className="ink-button">
                  Email {profile.name.split(" ")[0]}
                </a>
                <button type="button" onClick={() => setOpen(false)} className="paper-button">
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ResumeDialogContext.Provider>
  );
}
