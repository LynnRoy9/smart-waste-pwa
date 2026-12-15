"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import { roleLabel } from "@/lib/auth";
import { BrandMark } from "@/components/BrandMark";

type NavItem = { href: string; label: string; icon: "home" | "report" | "updates" | "operator" | "notifications" | "admin" | "login" | "signup" };

const base: NavItem[] = [{ href: "/", label: "Home", icon: "home" }];
const guest: NavItem[] = [
  { href: "/login", label: "Login", icon: "login" },
  { href: "/signup", label: "Sign up", icon: "signup" },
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

function Icon({ name, className = "h-5 w-5" }: { name: NavItem["icon"]; className?: string }) {
  const c = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "home": return <svg {...c}><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/></svg>;
    case "report": return <svg {...c}><path d="M11 5h2v14h-2z"/><path d="M5 11h14v2H5z"/></svg>;
    case "updates": return <svg {...c}><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="8"/></svg>;
    case "operator": return <svg {...c}><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>;
    case "notifications": return <svg {...c}><path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 7h18s-3 0-3-7"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>;
    case "admin": return <svg {...c}><path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20v-11"/></svg>;
    case "login": return <svg {...c}><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><path d="M10 17l5-5-5-5"/><path d="M15 12H3"/></svg>;
    case "signup": return <svg {...c}><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg>;
  }
}

function NavLink({ item, active, onClick, mobile = false }: { item: NavItem; active: boolean; onClick?: () => void; mobile?: boolean }) {
  const base = "group relative inline-flex items-center gap-2 rounded-xl font-semibold transition-all duration-200";
  const desktop = active
    ? "bg-gradient-to-b from-[#fffaf1] to-[#fff1d8] text-[#1a7a42] shadow-[0_8px_18px_rgba(243,154,45,0.28)] ring-1 ring-[#f39a2d]/35"
    : "text-[#51685d] hover:bg-[#fff8ef] hover:text-[#1a7a42] hover:shadow-[0_4px_12px_rgba(243,154,45,0.12)]";
  const mobileCls = active
    ? "flex-col gap-1 rounded-2xl bg-gradient-to-b from-[#fffaf1] to-[#fff1d8] px-2 py-2 text-[11px] text-[#1a7a42] shadow-[0_8px_16px_rgba(243,154,45,0.28)] ring-1 ring-[#f39a2d]/25"
    : "flex-col gap-1 rounded-2xl px-2 py-2 text-[11px] text-[#6a7f74] hover:bg-[#fffaf1]";

  return (
    <Link
      href={item.href}
      onClick={onClick}
      className={`${base} ${mobile ? mobileCls : `px-3.5 py-2.5 text-sm ${desktop}`}`}
      aria-current={active ? "page" : undefined}
    >
      <span className={`flex items-center justify-center ${active ? "text-[#d67d00]" : "text-[#6f8a7c] group-hover:text-[#d67d00]"} transition-colors`}>
        <Icon name={item.icon} className={mobile ? "h-[20px] w-[20px]" : "h-[18px] w-[18px]"} />
      </span>
      <span className={mobile ? "leading-none" : ""}>
        {mobile ? (item.label === "Report Waste" ? "Report" : item.label === "My Updates" ? "Updates" : item.label === "Notifications" ? "Alerts" : item.label) : item.label}
      </span>
      {!mobile && active && <span className="absolute inset-x-3 bottom-1.5 h-[3px] rounded-full bg-gradient-to-r from-[#f39a2d] to-[#ffbf63]" />}
    </Link>
  );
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
    <div className="min-h-screen bg-[#f6fbf7] text-[#163024]">
      <header className="sticky top-0 z-40 border-b border-[#e3ece7]/90 bg-white/90 shadow-[0_8px_24px_rgba(243,154,45,0.08)] backdrop-blur-xl">
        <div className="mx-auto flex min-h-[74px] w-[min(1180px,calc(100%-32px))] items-center gap-4 py-2 sm:w-[min(1180px,calc(100%-48px))]">
          <BrandMark href="/" size={24} />

          <button
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#f2dfc2] bg-[#fff8ef] text-[#d67d00] shadow-[0_4px_10px_rgba(243,154,45,0.12)] lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>

          <nav className="hidden flex-1 items-center gap-1.5 lg:flex" aria-label="Primary">
            {nav.map((item) => <NavLink key={item.href} item={item} active={isActive(item.href)} />)}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#dfeae5] bg-[#f6faf8] px-3.5 py-2 text-xs font-bold text-[#2f5a45]">
              <span className="h-2 w-2 rounded-full bg-[#2fb86a] shadow-[0_0_0_4px_rgba(47,184,106,0.14)]" />
              {session ? roleLabel(session.userType) : "Douala"}
            </span>
            {ready && session ? (
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#f6b25a] to-[#e08a10] text-xs font-extrabold text-white shadow-[0_6px_14px_rgba(243,154,45,0.28)]" aria-label="Signed in user" title={session.fullName}>
                  {initials}
                </div>
                <button className="text-sm font-bold text-[#6a7f74] transition-colors hover:text-[#c96f00]" onClick={logout}>Log out</button>
              </div>
            ) : (
              <Link href="/login" className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cfe3d8] bg-[#e8f3ed] text-sm font-extrabold text-[#1a7a42]" aria-label="Login">?</Link>
            )}
          </div>
        </div>

        {open && (
          <div className="border-t border-[#f0e2ca] bg-white px-4 py-3 shadow-[0_16px_30px_rgba(243,154,45,0.10)] lg:hidden">
            <nav className="mx-auto flex w-[min(1180px,calc(100%-8px))] flex-col gap-1.5" aria-label="Mobile primary">
              {nav.map((item) => <NavLink key={item.href} item={item} active={isActive(item.href)} onClick={() => setOpen(false)} />)}
              <div className="mt-2 flex items-center justify-between rounded-xl bg-[#f8fbf9] px-3 py-2">
                <span className="inline-flex items-center gap-2 text-xs font-bold text-[#2f5a45]">
                  <span className="h-2 w-2 rounded-full bg-[#2fb86a] shadow-[0_0_0_4px_rgba(47,184,106,0.14)]" />
                  {session ? roleLabel(session.userType) : "Douala"}
                </span>
                {ready && session ? (
                  <button className="text-sm font-bold text-[#c96f00]" onClick={() => { logout(); setOpen(false); }}>Log out</button>
                ) : (
                  <Link href="/login" onClick={() => setOpen(false)} className="text-sm font-bold text-[#1a7a42]">Log in</Link>
                )}
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="pb-24 lg:pb-8">{children}</main>

      <footer className="border-t border-[#e3ece7] bg-[#fbfefd] py-7 pb-28 lg:pb-7">
        <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col items-start justify-between gap-4 sm:w-[min(1180px,calc(100%-48px))] md:flex-row md:items-center">
          <div>
            <BrandMark href="/" size={20} />
            <p className="mt-2 text-[13px] text-[#5f7268]">Smart Waste Management System — Built for cleaner cities.</p>
          </div>
          <p className="text-[13px] text-[#5f7268]">© 2026 EcoWatch. Green &amp; Orange for a cleaner tomorrow.</p>
        </div>
      </footer>

      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-5 gap-1 border-t border-[#f0e2ca] bg-white/95 px-2 pb-[calc(8px+env(safe-area-inset-bottom))] pt-2 shadow-[0_-10px_28px_rgba(243,154,45,0.12)] backdrop-blur-xl lg:hidden" aria-label="Mobile">
        {nav.slice(0, 5).map((item) => <NavLink key={item.href} item={item} active={isActive(item.href)} mobile />)}
      </nav>
    </div>
  );
}
