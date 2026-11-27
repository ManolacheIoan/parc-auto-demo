/** Semnul DriveLine: un drum în perspectivă cu linia mediană întreruptă. SVG propriu. */
export function Mark({ className = "h-9 w-9", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect x=".5" y=".5" width="39" height="39" rx="10.5" fill="#1a1d21" stroke={dark ? "#4a515c" : "none"} />
      <path d="M8 33 L18.2 9 h3.6 L32 33 Z" fill="#2b59ff" />
      <path d="M20 31.5v-4.2M20 24v-3.4M20 17.6v-2.6M20 12.4v-1.8" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" />
    </svg>
  );
}

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <Mark dark={dark} />
      <span className={`font-display text-[1.35rem] leading-none font-bold tracking-[-0.03em] ${dark ? "text-white" : "text-ink"}`}>
        Drive<span className={dark ? "text-cobalt-l" : "text-cobalt"}>Line</span>
        <span className={`ml-1.5 align-[.2em] text-[10px] font-semibold tracking-[0.18em] uppercase ${dark ? "text-argint" : "text-muted"}`}>Auto</span>
      </span>
    </span>
  );
}
