function Arrow({ d, className }: { d: string; className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return <Arrow className={className} d="M3 8h10M9 4l4 4-4 4" />;
}

export function ArrowLeft({ className }: { className?: string }) {
  return <Arrow className={className} d="M13 8H3M7 4L3 8l4 4" />;
}

export function ArrowDown({ className }: { className?: string }) {
  return <Arrow className={className} d="M8 3v10M4 9l4 4 4-4" />;
}

export function ArrowUpRight({ className }: { className?: string }) {
  return <Arrow className={className} d="M5 11l6-6M6 5h5v5" />;
}
