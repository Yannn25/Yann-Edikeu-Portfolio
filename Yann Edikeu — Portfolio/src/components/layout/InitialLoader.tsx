"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/i18n/I18nProvider";
import { CrownLoader } from "@/components/3d/CrownLoader";

export function InitialLoader() {
  const { t } = useI18n();
  const reduce = useReducedMotion();
  const [show, setShow] = useState(true);

  const dismiss = useCallback(() => {
    setShow(false);
    try {
      sessionStorage.setItem("ye-intro", "1");
    } catch {
      // Ignore private-mode storage errors.
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let alreadySeen = false;
    try {
      alreadySeen = sessionStorage.getItem("ye-intro") === "1";
    } catch {
      alreadySeen = false;
    }

    if (params.has("nofx") || reduce || alreadySeen) {
      setShow(false);
      return;
    }

    const timer = window.setTimeout(dismiss, 1600);
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === "Escape" ||
        event.key === "Enter" ||
        event.key === " "
      ) {
        dismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss, reduce]);

  return (
    <AnimatePresence>
      {show ? (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          onClick={dismiss}
          className="fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center bg-bg motion-reduce:hidden"
          role="status"
          aria-label={t.loader.aria}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <CrownLoader
              className="h-52 w-52 sm:h-60 sm:w-60"
              spin={0.4}
              lazy={false}
            />
          </motion.div>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 font-display text-3xl font-bold leading-none text-ink"
          >
            Yann Edikeu
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-1 font-hand text-xl text-ink-muted"
          >
            {t.loader.caption}
          </motion.p>
          <span className="mt-3 block h-px w-40 overflow-hidden bg-line">
            <motion.span
              className="block h-full bg-accent"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ duration: 1.7, ease: "easeInOut" }}
            />
          </span>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
