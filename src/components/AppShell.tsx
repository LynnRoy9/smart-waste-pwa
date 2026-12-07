"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { roleLabel } from "@/lib/auth";

type NavItem = { href: string; label: string; icon: "home" | "report" | "updates" | "operator" | "notifications" | "admin" | "login" };

const base: NavItem[] = [{ href: "/", label: "Home", icon: "home" }];
const guest: NavItem[] = [
  { href: "/login", label: "Login", icon: "login" },
  { href: "/signup", label: "Sign up", icon: "report" },
];
const citizen: NavItem[] = [
  { href: "/report", label: "Report Waste", icon: "report" },
  { href: "/updates", label: "My Updates", icon: "updates" },
];
const operator: NavItem[] = [
  { href: "/operator", label: "Operator", icon: "operator" },
  { href: "/notifications", label: "Notifications", icon: "notifications" },
];
const admin: NavItem[] = [
  { href: "/operator", label: "Operator", icon: "operator" },
  { href: "/notifications", label: "Notifications", icon: "notifications" },
  { href: "/admin", label: "Admin", icon: "admin" },
];

function Icon({ name }: { name: NavItem["icon"] }) {
  const c = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  switch (name) {
    case "home": return <svg {...c}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>;
    case "report": return <svg {...c}><path d="M12 5v14M5 12h14"/></svg>;
    case "updates": return <svg {...c}><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="8"/></svg>;
    case "operator": return <svg {...c}><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>;
    case "notifications": return <svg {...c}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>;
    case "admin": return <svg {...c}><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20v-11"/></svg>;
    case "login": return <svg {...c}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>;
  }
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { session, ready, logout } = useAuth();

  const nav = useMemo(() => {
    const roleItems = !session ? guest : session.userType === "citizen" ? citizen : session.userType === "operator" ? operator : admin;
    return [...base, ...roleItems];
  }, [session]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const initials = session?.fullName ? session.fullName.split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join("") : "G";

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
            <span className="live-pill"><span className="live-dot" />{session ? roleLabel(session.userType) : "Douala"}</span>
            {ready && session ? (
              <div className="user-menu">
                <div className="avatar" aria-label="Signed in user" title={session.fullName}>{initials}</div>
                <button className="logout-btn" onClick={logout}>Log out</button>
              </div>
            ) : (
              <Link href="/login" className="avatar-link" aria-label="Login">
                <div className="avatar guest">?</div>
              </Link>
            )}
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
        {nav.slice(0, 5).map((item) => (
          <Link key={item.href} href={item.href} className={`tab-item ${isActive(item.href) ? "active" : ""}`}>
            <Icon name={item.icon} />
            <span>{item.label === "Report Waste" ? "Report" : item.label === "My Updates" ? "Updates" : item.label === "Notifications" ? "Alerts" : item.label === "Sign up" ? "Sign up" : item.label}</span>
          </Link>
        ))}
      </nav>

      <style jsx>{`
        .app { min-height: 100vh; display: flex; flex-direction: column; }
        .topbar { position: sticky; top: 0; z-index: 40; background: rgba(255,255,255,0.94); backdrop-filter: blur(10px); border-bottom: 1px solid #e3ece7; box-shadow: 0 6px 20px rgba(243,154,45,0.08); }
        .topbar-inner { display: flex; align-items: center; gap: 24px; min-height: 72px; padding: 10px 0; }
        .logo { display: inline-flex; align-items: center; gap: 10px; text-decoration: none; margin-right: 10px; }
        .logo-mark { width: 40px; height: 40px; background: linear-gradient(135deg, #2fb86a, #1a7a42); border-radius: 12px; display: flex; align-items: center; justify-content: center; color: #fff; box-shadow: 0 6px 14px rgba(31,143,78,0.25); }
        .logo-text { display: inline-flex; align-items: baseline; gap: 1px; }
        .main-nav { display: flex; align-items: center; gap: 8px; flex: 1; flex-wrap: wrap; }
        .nav-link { position: relative; padding: 11px 16px; border-radius: 12px; font-size: 14px; font-weight: 700; color: #4f665b; text-decoration: none; transition: all .18s ease; }
        .nav-link:hover { background: #fff8ef; color: #1a7a42; box-shadow: 0 4px 12px rgba(243,154,45,0.12); }
        .nav-link.active { background: linear-gradient(180deg, #fffaf1 0%, #fff3df 100%); color: #1a7a42; box-shadow: 0 6px 16px rgba(243,154,45,0.28), 0 0 0 1px rgba(243,154,45,0.25); }
        .nav-link.active::after { content: ""; position: absolute; left: 14px; right: 14px; bottom: 6px; height: 3px; border-radius: 999px; background: linear-gradient(90deg, #f39a2d, #ffbf63); }
        .topbar-right { display: flex; align-items: center; gap: 14px; margin-left: auto; }
        .live-pill { display: inline-flex; align-items: center; gap: 8px; padding: 8px 14px; background: #f6faf8; border: 1px solid #dfeae5; border-radius: 999px; font-size: 13px; font-weight: 700; color: #2f5a45; white-space: nowrap; }
        .live-dot { width: 8px; height: 8px; background: #2fb86a; border-radius: 50%; box-shadow: 0 0 0 4px rgba(47,184,106,0.15); }
        .user-menu { display: flex; align-items: center; gap: 10px; }
        .avatar { width: 38px; height: 38px; border-radius: 50%; background: linear-gradient(135deg, #f6b25a, #e08a10); color: #fff; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 800; box-shadow: 0 6px 14px rgba(243,154,45,0.28); }
        .avatar.guest { background: #e8f3ed; color: #1a7a42; box-shadow: none; border: 1px solid #cfe3d8; }
        .avatar-link { text-decoration: none; }
        .logout-btn { background: transparent; border: none; color: #6a7f74; font: inherit; font-size: 13px; font-weight: 700; cursor: pointer; padding: 6px 0; }
        .logout-btn:hover { color: #c96f00; }
        .menu-btn { display: none; margin-left: auto; background: #fff8ef; border: 1px solid #f2dfc2; border-radius: 10px; width: 42px; height: 42px; align-items: center; justify-content: center; color: #d67d00; cursor: pointer; box-shadow: 0 4px 10px rgba(243,154,45,0.12); }
        .main { flex: 1; padding-bottom: 24px; }
        .footer { border-top: 1px solid #e3ece7; background: #fbfefd; padding: 28px 0; margin-top: 20px; }
        .footer-inner { display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; flex-wrap: wrap; }
        .mobile-tabbar { display: none; }
        @media (max-width: 980px) {
          .main-nav { display: none; position: absolute; top: calc(100% + 8px); left: 16px; right: 16px; flex-direction: column; align-items: stretch; background: #fff; border: 1px solid #f0e2ca; border-radius: 16px; padding: 10px; box-shadow: 0 16px 30px rgba(243,154,45,0.12); }
          .main-nav.open { display: flex; }
          .menu-btn { display: inline-flex; }
          .topbar-right { margin-left: 0; }
          .live-pill { display: none; }
        }
        @media (max-width: 720px) {
          .main { padding-bottom: 92px; }
          .footer { padding-bottom: 96px; }
          .mobile-tabbar { display: grid; grid-template-columns: repeat(5, 1fr); position: fixed; bottom: 0; left: 0; right: 0; background: rgba(255,255,255,0.97); backdrop-filter: blur(10px); border-top: 1px solid #f0e2ca; padding: 8px 6px calc(8px + env(safe-area-inset-bottom)); z-index: 50; box-shadow: 0 -8px 24px rgba(243,154,45,0.12); }
          .tab-item { display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 8px 4px; font-size: 11px; font-weight: 700; color: #6a7f74; text-decoration: none; border-radius: 12px; transition: all .18s ease; }
          .tab-item.active { color: #1a7a42; background: linear-gradient(180deg, #fffaf1 0%, #fff1d8 100%); box-shadow: 0 6px 14px rgba(243,154,45,0.28), inset 0 0 0 1px rgba(243,154,45,0.22); }
        }
      `}</style>
    </div>
  );
}
