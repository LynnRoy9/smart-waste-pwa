import Link from "next/link";

export function BrandMark({ href = "/", size = 22 }: { href?: string; size?: number }) {
  const mark = (
    <span className="logo-mark-wrap" style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <span className="logo-mark" aria-hidden style={{ width: 40, height: 40, background: "linear-gradient(135deg, #2fb86a, #1a7a42)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: "0 6px 14px rgba(31,143,78,0.25)" }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M7 7l1 12c.1 1 .9 1.8 1.9 1.8h4.2c1 0 1.8-.8 1.9-1.8l1-12" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/><path d="M5 7h14" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/><path d="M9 7l.5-2h5l.5 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/></svg>
      </span>
      <span style={{ display: "inline-flex", alignItems: "baseline", gap: 1 }}>
        <span className="brand" style={{ fontSize: size, color: "#1a7a42" }}>Eco</span>
        <span className="brand" style={{ fontSize: size, color: "#e08a10" }}>Watch</span>
      </span>
    </span>
  );
  if (!href) return mark;
  return <Link href={href} aria-label="EcoWatch home" style={{ textDecoration: "none" }}>{mark}</Link>;
}
