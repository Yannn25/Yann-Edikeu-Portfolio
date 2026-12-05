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
import { X } from "lucide-react";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteLinks } from "@/data/projects";
import { useI18n } from "@/i18n/I18nProvider";
import { uiFor } from "@/i18n/ui";

type ContactContextValue = { openContact: () => void };
const ContactContext = createContext<ContactContextValue | null>(null);

export function ContactDialogProvider({ children }: { children: ReactNode }) {
  const { t, lang } = useI18n();
  const copy = uiFor(lang);
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const openContact = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href="/contact/"]');
      if (link) {
        event.preventDefault();
        setOpen(true);
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (!open) return;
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
  }, [open, close]);

  return (
    <ContactContext.Provider value={{ openContact }}>
      {children}
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[130] flex items-center justify-center overflow-y-auto bg-bg/80 p-4 backdrop-blur-sm sm:p-6"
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
              aria-labelledby="contact-dialog-title"
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="contact-dialog-scroll relative my-auto max-h-[min(88vh,760px)] w-full max-w-5xl overflow-y-auto overscroll-y-contain rounded-2xl border border-line bg-bg p-6 shadow-[0_30px_90px_-30px_rgba(5,20,60,0.6)] sm:p-8 lg:p-10"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={copy.contactClose}
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-muted transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid gap-8 md:grid-cols-[minmax(0,1.35fr)_minmax(16rem,0.8fr)] md:gap-10">
                <section>
                  <h2
                    id="contact-dialog-title"
                    className="font-display font-bold leading-none text-ink"
                    style={{ fontSize: "var(--fs-2xl)" }}
                  >
                    {t.contact.title}
                  </h2>
                  <p className="mt-3 max-w-xl text-ink-muted">{t.contact.lead}</p>
                  <div className="mt-7">
                    <ContactForm />
                  </div>
                </section>

                <aside className="h-fit rounded-xl border border-line bg-surface p-5 sm:p-6 mt-6 md:mt-2">
                  <p className="font-hand text-xl text-accent">
                    {t.contact.linksTitle}
                  </p>
                  <ul className="mt-4 space-y-4">
                    <li>
                      <a
                        href={siteLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-accent"
                      >
                        GitHub <span className="text-ink-muted">— Yannn25</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={siteLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center text-ink transition-colors hover:text-accent"
                      >
                        LinkedIn{" "}
                        <span className="text-ink-muted">— Yann Edikeu</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`mailto:${siteLinks.email}`}
                        className="inline-flex min-h-11 break-all text-ink transition-colors hover:text-accent"
                      >
                        Mail{" "}
                        <span className="text-ink-muted">— {siteLinks.email}</span>
                      </a>
                    </li>
                  </ul>
                </aside>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </ContactContext.Provider>
  );
}

export function useContactDialog() {
  const value = useContext(ContactContext);
  if (!value) throw new Error("useContactDialog must be used within provider");
  return value;
}

export function ContactButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { openContact } = useContactDialog();
  return (
    <button type="button" onClick={openContact} className={className}>
      {children}
    </button>
  );
}
