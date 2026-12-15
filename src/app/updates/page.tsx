import Link from "next/link";
import { reports, statusTone } from "@/lib/data";

const statusChip: Record<string, string> = {
  "pill-green": "bg-[#e6f5ec] text-[#1a7a42]",
  "pill-orange": "bg-[#fff1dc] text-[#c96f00]",
  "pill-gray": "bg-[#eef2f0] text-[#5f7268]",
  "pill-red": "bg-[#fdeae8] text-[#c94a3a]",
};

export default function UpdatesPage() {
  const pending = reports.filter(r => r.status === "Pending").length;
  const progress = reports.filter(r => r.status === "In Progress").length;
  const resolved = reports.filter(r => r.status === "Resolved").length;
  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8 sm:w-[min(1180px,calc(100%-48px))]">
      <div className="py-7 pb-2">
        <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Citizen updates</p>
        <h1 className="m-0 mb-1.5 text-[clamp(26px,4vw,38px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">My waste reports</h1>
        <p className="m-0 max-w-[720px] text-[16px] leading-7 text-[#5f7268]">Track the status of issues you&apos;ve reported and see replies from cleanup crews.</p>
      </div>

      <div className="mt-2 mb-5 flex flex-wrap gap-3">
        {[
          { n: reports.length, label: "Total reports", cls: "text-[#173a2a]" },
          { n: pending, label: "Pending", cls: "text-[#d67d00]" },
          { n: progress, label: "In progress", cls: "text-[#1a7a42]" },
          { n: resolved, label: "Resolved", cls: "text-[#6a7f74]" },
        ].map((s) => (
          <div key={s.label} className="inline-flex items-center gap-2 rounded-xl border border-[#dbe8e1] bg-white px-4 py-2.5 text-sm font-semibold text-[#4f665b]">
            <span className={`text-lg font-[800] [font-family:var(--font-display),var(--font-body),sans-serif] ${s.cls}`}>{s.n}</span>{s.label}
          </div>
        ))}
      </div>

      <div className="grid gap-4">
        {reports.map((r) => (
          <Link href={`/reports/${r.id}`} key={r.id} className="block rounded-2xl border border-[#dbe9e1] bg-white p-5 no-underline shadow-[0_6px_18px_rgba(22,48,36,0.04)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(22,48,36,0.07)] sm:p-6">
            <div className="mb-2.5 flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="text-[13px] font-extrabold tracking-[0.02em] text-[#5f7268]">{r.id}</span>
                <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusChip[statusTone[r.status]]}`}>{r.status}</span>
              </div>
              <span className="text-[13px] text-[#5f7268]">{r.time}</span>
            </div>
            <h2 className="m-0 mb-1 text-[20px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">{r.title}</h2>
            <p className="m-0 mb-3 text-sm text-[#5f7268]">{r.location}</p>
            <div className="flex flex-wrap gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3ece7] bg-[#f5f9f7] px-2.5 py-1.5 text-xs font-bold text-[#4f665b]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/></svg>
                {r.category}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#d3e8da] bg-[#eaf6ef] px-2.5 py-1.5 text-xs font-bold text-[#1a7a42]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4"/></svg>
                AI {r.confidence}%
              </span>
              {r.crew && <span className="inline-flex rounded-lg border border-[#f2e3c9] bg-[#fff7ec] px-2.5 py-1.5 text-xs font-bold text-[#b86a00]">{r.crew}</span>}
            </div>
            <div className="mt-4 border-t border-[#edf2ef] pt-3.5">
              <span className="text-sm font-bold text-[#1f8f4e]">View details <span aria-hidden>→</span></span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
