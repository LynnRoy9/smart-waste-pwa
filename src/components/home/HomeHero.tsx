import Link from "next/link";
import { reports, statusTone } from "@/lib/data";

const statusDot: Record<string, string> = {
  "pill-green": "bg-[#2fb86a] shadow-[0_0_0_4px_rgba(47,184,106,0.12)]",
  "pill-orange": "bg-[#f39a2d] shadow-[0_0_0_4px_rgba(243,154,45,0.12)]",
  "pill-red": "bg-[#dc5a4a] shadow-[0_0_0_4px_rgba(220,90,74,0.12)]",
  "pill-gray": "bg-[#9aa9a1]",
};

export function HomeHero() {
  const recent = reports.slice(0, 4);
  return (
    <section className="border-b border-[#e6efea] bg-gradient-to-b from-[#f2faf5] to-[#f6fbf7] py-8 sm:py-10">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-9 sm:w-[min(1180px,calc(100%-48px))] lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div>
          <p className="reveal mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#d3e8da] bg-[#eaf6ef] px-3.5 py-2 text-[13px] font-bold text-[#2f6a4c]">
            <span className="pulse-glow h-2 w-2 rounded-full bg-[#2fb86a]" />
            Smart Waste Management for Cameroon
          </p>
          <h1 className="reveal reveal-delay-1 m-0 max-w-[760px] text-[clamp(34px,4.8vw,56px)] font-[800] leading-[1.08] tracking-[-0.03em] text-[#142c21] [font-family:var(--font-display),var(--font-body),sans-serif]">
            Clean streets start with a <span className="text-[#1f8f4e]">quick</span> <span className="text-[#e08a10]">report.</span>
          </h1>
          <p className="reveal reveal-delay-2 mt-5 mb-7 max-w-[580px] text-[16px] leading-[1.75] text-[#556a60] sm:text-[17px]">
            EcoWatch connects citizens, Hysacam operators, and city administrators so waste issues are reported,
            tracked, and resolved faster — building cleaner, healthier neighborhoods.
          </p>
          <div className="reveal reveal-delay-3 mb-7 flex flex-wrap gap-3.5">
            <Link href="/report" className="inline-flex items-center gap-2 rounded-xl bg-[#f39a2d] px-5 py-3 text-[15px] font-bold text-white shadow-[0_8px_18px_rgba(243,154,45,0.28)] transition hover:brightness-95">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
              Report Waste Now
            </Link>
            <Link href="/signup" className="inline-flex items-center gap-2 rounded-xl border border-[#b9d9c7] bg-white px-5 py-3 text-[15px] font-bold text-[#1a7a42] transition hover:bg-[#f7fcf9]">
              Create Account
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m9 18 6-6-6-6"/></svg>
            </Link>
          </div>
          <div className="reveal reveal-delay-4 flex flex-wrap gap-x-7 gap-y-4 border-t border-[#dfeae4] pt-5">
            <div className="flex items-baseline gap-2"><strong className="text-[22px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">2.4k+</strong><span className="text-[13px] font-semibold text-[#5f7268]">Reports resolved</span></div>
            <div className="flex items-baseline gap-2"><strong className="text-[22px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">3</strong><span className="text-[13px] font-semibold text-[#5f7268]">Cities covered</span></div>
            <div className="flex items-baseline gap-2"><strong className="text-[22px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">&lt; 24h</strong><span className="text-[13px] font-semibold text-[#5f7268]">Avg. response</span></div>
          </div>
        </div>

        <div className="reveal reveal-delay-3 float-soft rounded-[20px] border border-[#dbe9e1] bg-white p-4 shadow-[0_10px_28px_rgba(22,48,36,0.06)] sm:p-5" aria-label="Live reports preview">
          <div className="mb-4 flex items-start justify-between gap-3">
            <div>
              <p className="m-0 text-[12px] font-bold uppercase tracking-[0.06em] text-[#1a7a42]">Live city view</p>
              <h2 className="m-0 mt-1 text-[20px] font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Recent reports</h2>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff1dc] px-3 py-1.5 text-[12px] font-bold text-[#c96f00]">
              <span className="inline-block h-[7px] w-[7px] rounded-full bg-[#2fb86a]" /> Live
            </span>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-[#dbe8e1] bg-[#eef7f1]">
            <svg viewBox="0 0 560 290" className="block h-auto w-full" role="img" aria-label="Stylized city map with report locations">
              <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d7e7dd" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="560" height="290" fill="#edf6f0"/>
              <rect width="560" height="290" fill="url(#grid)"/>
              <path d="M0 210 C80 190 120 240 200 220 C280 200 300 130 380 150 C440 165 500 120 560 130 L560 290 L0 290 Z" fill="#dfeee5"/>
              <path d="M60 0 L90 290" stroke="#fff" strokeWidth="14"/>
              <path d="M0 120 L560 95" stroke="#fff" strokeWidth="14"/>
              <path d="M260 0 L220 290" stroke="#fff" strokeWidth="10"/>
              <path d="M0 200 L560 170" stroke="#fff" strokeWidth="10"/>
              <path d="M420 0 L450 290" stroke="#fff" strokeWidth="10"/>
              <path d="M60 0 L90 290" stroke="#cfe0d6" strokeWidth="2"/>
              <path d="M0 120 L560 95" stroke="#cfe0d6" strokeWidth="2"/>
              <path d="M260 0 L220 290" stroke="#cfe0d6" strokeWidth="2"/>
              <path d="M0 200 L560 170" stroke="#cfe0d6" strokeWidth="2"/>
              <path d="M420 0 L450 290" stroke="#cfe0d6" strokeWidth="2"/>
              <g fill="#c9ddd1" stroke="#b7cfc0" strokeWidth="1">
                <rect x="110" y="35" width="70" height="45" rx="4"/><rect x="300" y="30" width="90" height="50" rx="4"/><rect x="470" y="30" width="60" height="55" rx="4"/>
                <rect x="110" y="135" width="80" height="40" rx="4"/><rect x="300" y="185" width="100" height="55" rx="4"/><rect x="470" y="185" width="70" height="60" rx="4"/>
                <rect x="10" y="35" width="35" height="60" rx="4"/><rect x="10" y="225" width="70" height="45" rx="4"/>
              </g>
              <g><circle cx="350" cy="95" r="14" fill="#f39a2d" fillOpacity="0.2"/><circle cx="350" cy="95" r="7" fill="#f39a2d" stroke="#fff" strokeWidth="2"/></g>
              <g><circle cx="160" cy="160" r="14" fill="#e05a4a" fillOpacity="0.18"/><circle cx="160" cy="160" r="7" fill="#e05a4a" stroke="#fff" strokeWidth="2"/></g>
              <g><circle cx="455" cy="155" r="14" fill="#2fb86a" fillOpacity="0.18"/><circle cx="455" cy="155" r="7" fill="#2fb86a" stroke="#fff" strokeWidth="2"/></g>
              <g><circle cx="250" cy="235" r="14" fill="#2fb86a" fillOpacity="0.18"/><circle cx="250" cy="235" r="7" fill="#2fb86a" stroke="#fff" strokeWidth="2"/></g>
            </svg>
            <div className="absolute bottom-3 left-3 inline-flex items-center gap-2.5 rounded-xl border border-[#dbe8e1] bg-white/95 px-3.5 py-2.5 text-[13px] font-semibold text-[#355243] shadow-[0_8px_18px_rgba(22,48,36,0.08)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#f39a2d] shadow-[0_0_0_4px_rgba(243,154,45,0.15)]" /> 12 active reports in Douala
            </div>
          </div>

          <div className="mt-3.5 flex flex-col">
            {recent.map((r) => (
              <Link key={r.id} href={`/reports/${r.id}`} className="flex items-center gap-3 border-b border-[#edf2ef] px-1 py-3 no-underline last:border-b-0 last:pb-0.5 hover:bg-[#fafdfb]">
                <span className={`h-2.5 w-2.5 flex-none rounded-full ${statusDot[statusTone[r.status]] || "bg-[#9aa9a1]"}`} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold text-[#1e3a2d]">{r.title}</span>
                  <span className="block truncate text-xs text-[#5f7268]">{r.location}</span>
                </span>
                <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${statusTone[r.status] === "pill-green" ? "bg-[#e6f5ec] text-[#1a7a42]" : statusTone[r.status] === "pill-orange" ? "bg-[#fff1dc] text-[#c96f00]" : "bg-[#eef2f0] text-[#5f7268]"}`}>{r.status}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
