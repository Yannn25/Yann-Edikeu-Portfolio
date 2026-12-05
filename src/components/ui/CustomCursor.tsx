"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-80);
  const y = useMotionValue(-80);
  const ringX = useSpring(x, { stiffness: 380, damping: 30, mass: 0.35 });
  const ringY = useSpring(y, { stiffness: 380, damping: 30, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches || reduce.matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const interactiveSelector =
      "a, button, [role='button'], input, textarea, select, label[for], [data-cursor='hover']";

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;

      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      const target = event.target;
      setHovering(
        target instanceof Element
          ? Boolean(target.closest(interactiveSelector))
          : false,
      );
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onBlur = () => {
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    document.documentElement.addEventListener("pointerenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    window.addEventListener("pointercancel", onUp, { passive: true });
    window.addEventListener("blur", onBlur);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("blur", onBlur);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[250]"
        style={{ x: ringX, y: ringY }}
      >
        <motion.span
          className="block -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent"
          animate={{
            width: hovering ? 36 : 22,
            height: hovering ? 36 : 22,
            opacity: visible ? (hovering ? 0.95 : 0.55) : 0,
            scale: pressed ? 0.82 : 1,
          }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[251]"
        style={{ x, y }}
      >
        <span className="block h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent" />
      </motion.div>
    </>
  );
}
