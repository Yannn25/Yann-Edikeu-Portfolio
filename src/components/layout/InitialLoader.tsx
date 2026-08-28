"use client";

import { useState, useEffect } from "react";
import { CrownLoader } from "../3d/CrownLoader";

export function InitialLoader() {
  const [isVisible, setIsVisible] = useState(true);
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    // Keep the loader visible for a minimum duration to show the crown,
    // then fade it out to not block the main app.
    const timer = setTimeout(() => {
      setIsFading(true);
      setTimeout(() => setIsVisible(false), 500); // 500ms fade out
    }, 2000); // 2 seconds minimum loading time

    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-background transition-opacity duration-500 pointer-events-none ${
        isFading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="w-64 h-64">
        <CrownLoader />
      </div>
    </div>
  );
}
