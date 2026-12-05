export function BoatMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 20"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M5 11.5h18l-3.4 4.2H8.4L5 11.5Z" />
      <path d="M14 11V4.5" />
      <path d="M14 4.5l5 4.6h-5" />
      <path
        d="M2 18.5c2 -1.2 4 -1.2 6 0c2 1.2 4 1.2 6 0c2 -1.2 4 -1.2 6 0c2 1.2 4 1.2 6 0"
        opacity="0.5"
      />
    </svg>
  );
}

export function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowLeft({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 12H5M11 18l-6-6 6-6" />
    </svg>
  );
}

export function ArrowUpRight({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function BoatScene({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 120"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M52 70h96l-18 24H70L52 70Z" />
      <path d="M100 70V26" />
      <path d="M100 26l30 28h-30" />
      <path
        d="M14 104c8 -5 16 -5 24 0c8 5 16 5 24 0c8 -5 16 -5 24 0c8 5 16 5 24 0c8 -5 16 -5 24 0c8 5 16 5 24 0"
        opacity="0.45"
      />
      <circle cx="168" cy="18" r="3" opacity="0.6" />
      <circle cx="34" cy="26" r="2" opacity="0.45" />
      <circle cx="146" cy="40" r="1.6" opacity="0.4" />
    </svg>
  );
}
