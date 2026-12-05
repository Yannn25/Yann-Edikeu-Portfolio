"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { uiFor } from "@/i18n/ui";
import { useCrownEgg } from "@/components/crown/CrownEasterEgg";

export function CrownTrigger({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const { lang } = useI18n();
  const copy = uiFor(lang);
  const { openCrown } = useCrownEgg();
  const clickCount = useRef(0);
  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const holdTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const suppressClick = useRef(false);
  const longPressTriggered = useRef(false);

  useEffect(
    () => () => {
      if (clickTimer.current) clearTimeout(clickTimer.current);
      if (holdTimer.current) clearTimeout(holdTimer.current);
    },
    [],
  );

  const clearHold = () => {
    if (holdTimer.current) clearTimeout(holdTimer.current);
    holdTimer.current = null;
    pointerStart.current = null;
  };

  const handleClick = () => {
    if (suppressClick.current) {
      suppressClick.current = false;
      return;
    }
    if (longPressTriggered.current) {
      longPressTriggered.current = false;
      return;
    }

    clickCount.current += 1;
    if (clickTimer.current) clearTimeout(clickTimer.current);
    if (clickCount.current >= 3) {
      clickCount.current = 0;
      clickTimer.current = null;
      openCrown("verse");
      return;
    }

    clickTimer.current = setTimeout(() => {
      clickCount.current = 0;
      clickTimer.current = null;
    }, 2400);
  };

  return (
    <button
      type="button"
      aria-label={`${copy.crownLabel}. ${copy.crownInteraction}`}
      title={copy.crownInteraction}
      onClick={handleClick}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        pointerStart.current = { x: event.clientX, y: event.clientY };
        suppressClick.current = false;
        holdTimer.current = setTimeout(() => {
          longPressTriggered.current = true;
          clickCount.current = 0;
          if (clickTimer.current) clearTimeout(clickTimer.current);
          clickTimer.current = null;
          holdTimer.current = null;
          openCrown("verse");
        }, 7000);
      }}
      onPointerMove={(event) => {
        const start = pointerStart.current;
        if (!start) return;
        if (
          Math.hypot(event.clientX - start.x, event.clientY - start.y) > 10
        ) {
          suppressClick.current = true;
          clearHold();
        }
      }}
      onPointerUp={clearHold}
      onPointerLeave={clearHold}
      onPointerCancel={clearHold}
      onContextMenu={(event) => event.preventDefault()}
      className={className}
    >
      {children}
    </button>
  );
}
