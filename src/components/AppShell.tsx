"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const nav = [
  { href: "/", label: "Home" },
  { href: "/report", label: "Report Waste" },
  { href: "/updates", label: "My Updates" },
  { href: "/operator", label: "Operator" },
  { href: "/admin", label: "Admin" },
];

function Icon({ name }: { name: string }) {
  const common = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "Home": return <svg {...common}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>;
    case "Report Waste": return <svg {...common}><path d="M12 5v14M5 12h14"/></svg>;
    case "My Updates": return <svg {...common}><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="8"/></svg>;
    case "Operator": return <svg {...common}><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>;
    case "Admin": return <svg {...common}><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20v-11"/></svg>;
    default: return <svg {...common}><circle cx="12" cy="12" r="8"/></svg>;
  }
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbar-inner container">
          <Link href="/" className="logo" aria-label="EcoWatch home">
            <span className="logo-mark" aria-hidden>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M7 7l1 12c.1 1 .9 1.8 1.9 1.8h4.2c1 0 1.8-.8 1.9-1.8l1-12" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/><path d="M5 7h14" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/><path d="M9 7l.5-2h5l.5 2" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/></svg>
            </span>
            <span className="logo-text">
              <span className="brand" style={{ fontSize: 22, color: "#1a7a42" }}>Eco</span>
              <span className="brand" style={{ fontSize: 22, color: "#e08a10" }}>Watch</span>
            </span>
          </Link>

          <button className="menu-btn" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>

          <nav className={`main-nav ${open ? "open" : ""}`} aria-label="Primary">
            {nav.map((item) => (
              <Link key={item.href} href={item.href} className={`nav-link ${isActive(item.href) ? "active" : ""}`} onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="topbar-right">
            <span className="live-pill"><span className="live-dot" />Douala</span>
            <div className="avatar" aria-label="Signed in user">LR</div>
          </div>
        </div>
      </header>

      <main className="main">{children}</main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <span className="brand" style={{ color: "#1a7a42" }}>Eco</span><span className="brand" style={{ color: "#e08a10" }}>Watch</span>
            <p className="muted" style={{ margin: "6px 0 0", fontSize: 13 }}>Smart Waste Management System · Built for cleaner cities.</p>
          </div>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>© 2026 EcoWatch. Green &amp; Orange for a cleaner tomorrow.</p>
        </div>
      </footer>

      <nav className="mobile-tabbar" aria-label="Mobile">
        {nav.map((item) => (
          <Link key={item.href} href={item.href} className={`tab-item ${isActive(item.href) ? "active" : ""}`}>
            <Icon name={item.label} />
            <span>{item.label === "Report Waste" ? "Report" : item.label === "My Updates" ? "Updates" : item.label}</span>
          </Link>
        ))}
      </nav>

      <style jsx>{`
        .app { min-height: 100vh; display: flex; flex-direction: column; }
        .topbar { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.94); backdrop-filter: blur(10px); border-bottom: 1px solid #e3ece7; }
        .topbar-inner { display: flex; align-items: center; gap: 24px; min-height: 68px; padding: 10px 0; }
        .logo { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; margin-right: 10px; }
        .logo-mark { width: 40px; height: 40px; background: linear-gradient(135deg, #2fb86a, #1a7a42); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #fff; box-shadow: 0 6px 14px rgba(31,143,78,0.25); }
        .logo-text { display: inline-flex; align-items: baseline; gap: 1px; }
        .main-nav { display: flex; align-items: center; gap: 6px; flex: 1; }
        .nav-link { padding: 10px 14px; border-radius: 8px; font-size: 14px; font-weight: 700; color: #4f665b; text-decoration: none; transition: background .15s, color .15s; }
        .nav-link:hover { background: #f2f8f5; color: #1a5c3a; }
        .nav-link.active { background: #e8f6ee; color: #1a7a42; }
        .topbar-right { display: flex; align-items: center; gap: 14px; margin-left: auto; }
        .live-pill { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; background: #f6faf8; border: 1px solid #dfeae5; border-radius: 999px; font-size: 13px; font-weight: 700; color: #2f5a45; }
        .live-dot { width: 8px; height: 8px; background: #2fb86a; border-radius: 50%; box-shadow: 0 0 0 4px rgba(47,184,106,0.15); }
        .avatar { width: 36px; height: 36px; border-radius: 50%; background: linear-gradient(135deg, #f6b25a, #e08a10); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; }
        .menu-btn { display: none; margin-left: auto; background: #f6faf8; border: 1px solid #dfeae5; border-radius: 10px; width: 42px; height: 42px; align-items: center; justify-content: center; color: #2f5a45; cursor: pointer; }
        .main { flex: 1; padding-bottom: 24px; }
        .footer { border-top: 1px solid #e3ece7; background: #fbfefd; padding: 28px 0; margin-top: 20px; }
        .footer-inner { display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; flex-wrap: wrap; }
        .mobile-tabbar { display: none; }
        @media (max-width: 980px) {
          .main-nav { display: none; position: absolute; top: calc(100% + 8px); left: 16px; right: 16px; flex-direction: column; align-items: stretch; background: #fff; border: 1px solid #e3ece7; border-radius: 14px; padding: 10px; box-shadow: 0 16px 30px rgba(22,48,36,0.08); }
          .main-nav.open { display: flex; }
          .menu-btn { display: inline-flex; }
          .topbar-right { margin-left: 0; }
          .live-pill { display: none; }
        }
        @media (max-width: 720px) {
          .main { padding-bottom: 84px; }
          .footer { padding-bottom: 90px; }
          .mobile-tabbar { display: grid; grid-template-columns: repeat(5, 1fr); position: fixed; bottom: 0; left: 0; right: 0; background: rgba(255,255,255,0.97); backdrop-filter: blur(10px); border-top: 1px solid #e3ece7; padding: 8px 6px calc(8px + env(safe-area-inset-bottom)); z-index: 50; }
          .tab-item { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 4px; font-size: 11px; font-weight: 700; color: #6a7f74; text-decoration: none; border-radius: 10px; }
          .tab-item.active { color: #1a7a42; background: #edf7f2; }
        }
      `}</style>
    </div>
  );
}
