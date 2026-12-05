"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { CrownFallback } from "@/components/ui/CrownFallback";

const Scene = dynamic(() => import("./CrownCanvas"), {
  ssr: false,
  loading: () => null,
});

type Support = "pending" | "ready" | "fallback";

export function CrownLoader({
  className = "",
  spin = 0.12,
  scrollDriven = false,
  lazy = true,
}: {
  className?: string;
  spin?: number;
  scrollDriven?: boolean;
  lazy?: boolean;
}) {
  const { resolvedTheme } = useTheme();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [support, setSupport] = useState<Support>("pending");
  const [inView, setInView] = useState(!lazy);
  const [sceneReady, setSceneReady] = useState(false);
  const [color, setColor] = useState("#1c56c9");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const coarse = window.matchMedia("(pointer: coarse)");

    const evaluate = () => {
      if (reduce.matches) {
        setSupport("fallback");
        return;
      }

      let webgl = false;
      try {
        const canvas = document.createElement("canvas");
        webgl = Boolean(
          canvas.getContext("webgl2") || canvas.getContext("webgl"),
        );
      } catch {
        webgl = false;
      }

      const memory = (navigator as Navigator & { deviceMemory?: number })
        .deviceMemory;
      const lowMemory = typeof memory === "number" && memory > 0 && memory < 2;
      const fewCores =
        typeof navigator.hardwareConcurrency === "number" &&
        navigator.hardwareConcurrency > 0 &&
        navigator.hardwareConcurrency < 3;

      setSupport(
        webgl && !coarse.matches && !lowMemory && !fewCores
          ? "ready"
          : "fallback",
      );
    };

    evaluate();
    reduce.addEventListener("change", evaluate);
    return () => reduce.removeEventListener("change", evaluate);
  }, []);

  useEffect(() => {
    if (!lazy) {
      setInView(true);
      return;
    }
    const element = wrapperRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: "180px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [lazy]);

  useEffect(() => {
    const readAccent = () =>
      getComputedStyle(document.documentElement)
        .getPropertyValue("--accent")
        .trim() || "#1c56c9";
    const frame = requestAnimationFrame(() => setColor(readAccent()));
    return () => cancelAnimationFrame(frame);
  }, [resolvedTheme]);

  const showScene = support === "ready" && inView;

  return (
    <div
      ref={wrapperRef}
      className={`relative ${className}`}
      aria-hidden="true"
    >
      <div
        className={`absolute inset-0 transition-opacity duration-700 ${
          sceneReady ? "opacity-0" : "opacity-100"
        }`}
      >
        <CrownFallback className="h-full w-full" />
      </div>

      {showScene ? (
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            sceneReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <Scene
            color={color}
            spin={spin}
            scrollDriven={scrollDriven}
            onReady={() => setSceneReady(true)}
          />
        </div>
      ) : null}
    </div>
  );
}
