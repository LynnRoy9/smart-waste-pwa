import Link from "next/link";

export function BrandMark({ href = "/", size = 24 }: { href?: string; size?: number }) {
  const mark = (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden
        className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#2fb86a] to-[#1a7a42] text-white shadow-[0_8px_16px_rgba(31,143,78,0.25)] ring-1 ring-white/40"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
          <path d="M7 7l1 12c.1 1 .9 1.8 1.9 1.8h4.2c1 0 1.8-.8 1.9-1.8l1-12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M5 7h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
          <path d="M9 7l.5-2h5l.5 2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </span>
      <span className="inline-flex items-baseline gap-0.5 font-[800] tracking-[-0.02em] [font-family:var(--font-display),var(--font-body),sans-serif]" style={{ fontSize: size }}>
        <span className="text-[#1a7a42]">Eco</span>
        <span className="text-[#e08a10]">Watch</span>
      </span>
    </span>
  );
  if (!href) return mark;
  return <Link href={href} aria-label="EcoWatch home" className="no-underline">{mark}</Link>;
}
