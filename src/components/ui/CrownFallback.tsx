export function CrownFallback({ className = "" }: { className?: string }) {
  const mask = "url(/images/crown-fallback.png)";

  return (
    <div
      aria-hidden="true"
      className={`bg-accent ${className}`}
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}
