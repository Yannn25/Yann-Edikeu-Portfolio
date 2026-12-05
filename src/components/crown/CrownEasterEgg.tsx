"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { uiFor } from "@/i18n/ui";
import { CrownFallback } from "@/components/ui/CrownFallback";

type CrownKind = "verse" | "paris";
type CrownContextValue = { openCrown: (kind: CrownKind) => void };

const CrownContext = createContext<CrownContextValue | null>(null);

const departments = [
  ["75", "Paris"],
  ["77", "Seine-et-Marne"],
  ["78", "Yvelines"],
  ["91", "Essonne"],
  ["92", "Hauts-de-Seine"],
  ["93", "Seine-Saint-Denis"],
  ["94", "Val-de-Marne"],
  ["95", "Val-d'Oise"],
];

export function CrownEasterEggProvider({ children }: { children: ReactNode }) {
  const { lang } = useI18n();
  const copy = uiFor(lang);
  const [kind, setKind] = useState<CrownKind | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openCrown = useCallback((next: CrownKind) => setKind(next), []);
  const close = useCallback(() => setKind(null), []);

  useEffect(() => {
    if (!kind) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previous;
      document.removeEventListener("keydown", onKey);
    };
  }, [kind, close]);

  return (
    <CrownContext.Provider value={{ openCrown }}>
      {children}
      <AnimatePresence>
        {kind ? (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center bg-bg/80 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={
                kind === "verse" ? copy.crownLabel : copy.parisTitle
              }
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-xl border border-line bg-bg p-7 text-center shadow-[0_30px_90px_-30px_rgba(5,20,60,0.6)] sm:p-10"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="absolute right-4 top-3 font-hand text-lg text-ink-muted hover:text-accent"
              >
                {copy.crownClose}
              </button>

              <CrownFallback className="mx-auto h-24 w-24" />

              {kind === "verse" ? (
                <p className="mt-5 font-hand text-2xl leading-snug text-ink sm:text-3xl">
                  {copy.verse}
                </p>
              ) : (
                <>
                  <h2 className="mt-4 font-display text-4xl font-bold leading-none text-ink">
                    {copy.parisTitle}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-ink-muted">
                    {copy.parisLead}
                  </p>
                  <ul className="mt-6 grid grid-cols-2 gap-2 text-left sm:grid-cols-4">
                    {departments.map(([number, name]) => {
                      const is94 = number === "94";
                      return (
                        <li
                          key={number}
                          className={`rounded-lg border p-3 ${
                            is94
                              ? "border-accent bg-accent text-bg"
                              : "border-line bg-surface text-ink"
                          }`}
                        >
                          <p className="font-display text-2xl leading-none">
                            {number}
                          </p>
                          <p
                            className={`mt-1 text-xs leading-tight ${
                              is94 ? "text-bg/80" : "text-ink-muted"
                            }`}
                          >
                            {name}
                          </p>
                        </li>
                      );
                    })}
                  </ul>
                  <p className="mt-5 font-hand text-xl text-accent">
                    {copy.paris94Note}
                  </p>
                </>
              )}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </CrownContext.Provider>
  );
}

export function useCrownEgg() {
  const value = useContext(CrownContext);
  if (!value) throw new Error("useCrownEgg must be used within its provider");
  return value;
}
