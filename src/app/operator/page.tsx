"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { reports, statusTone, type ReportStatus } from "@/lib/data";

const filters: Array<"All" | ReportStatus> = ["All", "Pending", "In Progress", "Resolved"];
const chip: Record<string, string> = { "pill-green": "bg-[#e6f5ec] text-[#1a7a42]", "pill-orange": "bg-[#fff1dc] text-[#c96f00]", "pill-gray": "bg-[#eef2f0] text-[#5f7268]" };

export default function OperatorPage() {
  const [filter, setFilter] = useState<"All" | ReportStatus>("All");
  const [items, setItems] = useState(reports);
  const [selected, setSelected] = useState(items[0].id);
  const visible = useMemo(() => items.filter((r) => (filter === "All" ? true : r.status === filter)), [items, filter]);
  const current = items.find((r) => r.id === selected) || visible[0] || items[0];
  function setStatus(id: string, status: ReportStatus) {
    setItems((prev) => prev.map((r) => (r.id === id ? { ...r, status, crew: r.crew || "Hysacam Crew #14" } : r)));
  }

  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8 sm:w-[min(1180px,calc(100%-48px))]">
      <div className="py-7 pb-2">
        <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Hysacam operator</p>
        <h1 className="m-0 mb-1.5 text-[clamp(26px,4vw,38px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Map &amp; executions</h1>
        <p className="m-0 max-w-[720px] text-[16px] leading-7 text-[#5f7268]">Monitor incoming reports, dispatch crews, and resolve waste issues across the city.</p>
      </div>

      <div className="mb-5 grid items-stretch gap-5 xl:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
          <div className="mb-3.5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="m-0 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Live map</p>
              <h2 className="m-0 mt-1 text-xl font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Douala - report locations</h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fff1dc] px-3 py-1.5 text-xs font-bold text-[#c96f00]"><span className="h-[7px] w-[7px] rounded-full bg-[#2fb86a]" /> {items.filter(i => i.status !== "Resolved").length} active issues</span>
          </div>
          <div className="relative overflow-hidden rounded-xl border border-[#dbe8e1]">
            <svg viewBox="0 0 760 360" className="block h-auto w-full" role="img" aria-label="Map showing report pins">
              <defs><pattern id="g2" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d7e7dd" strokeWidth="1"/></pattern></defs>
              <rect width="760" height="360" fill="#edf6f0"/><rect width="760" height="360" fill="url(#g2)"/>
              <path d="M0 255 C110 230 160 300 270 270 C380 240 420 165 520 185 C600 200 680 150 760 160 L760 360 L0 360 Z" fill="#dfeee5"/>
              <g stroke="#fff" strokeWidth="14"><path d="M90 0 L130 360"/><path d="M0 150 L760 120"/><path d="M360 0 L320 360"/><path d="M560 0 L600 360"/><path d="M0 250 L760 220"/></g>
              <g stroke="#cfe0d6" strokeWidth="2"><path d="M90 0 L130 360"/><path d="M0 150 L760 120"/><path d="M360 0 L320 360"/><path d="M560 0 L600 360"/><path d="M0 250 L760 220"/></g>
              <g fill="#c9ddd1" stroke="#b7cfc0"><rect x="160" y="45" width="110" height="55" rx="4"/><rect x="420" y="40" width="110" height="60" rx="4"/><rect x="640" y="50" width="90" height="60" rx="4"/><rect x="160" y="170" width="120" height="55" rx="4"/><rect x="410" y="240" width="130" height="70" rx="4"/><rect x="640" y="240" width="90" height="75" rx="4"/><rect x="10" y="50" width="60" height="75" rx="4"/></g>
              {[
                { cx: 470, cy: 120, color: "#f39a2d", id: "EW-4092" }, { cx: 220, cy: 200, color: "#dc5a4a", id: "EW-4091" },
                { cx: 620, cy: 190, color: "#2fb86a", id: "EW-4088" }, { cx: 340, cy: 290, color: "#8aa095", id: "EW-4085" },
              ].map((p) => (
                <g key={p.id} onClick={() => setSelected(p.id)} style={{ cursor: "pointer" }}>
                  <circle cx={p.cx} cy={p.cy} r={current.id === p.id ? 20 : 14} fill={p.color} fillOpacity="0.2" />
                  <circle cx={p.cx} cy={p.cy} r="8" fill={p.color} stroke="#fff" strokeWidth="2" />
                </g>
              ))}
            </svg>
            <div className="flex flex-wrap gap-4 border-t border-[#dbe8e1] bg-white/96 px-3.5 py-2.5 text-xs font-bold text-[#4f665b] sm:absolute sm:right-3.5 sm:bottom-3.5 sm:rounded-xl sm:border sm:shadow-[0_6px_14px_rgba(22,48,36,0.06)]">
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#dc5a4a] align-middle" />Pending</span>
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#f39a2d] align-middle" />In progress</span>
              <span><span className="mr-1.5 inline-block h-2.5 w-2.5 rounded-full bg-[#2fb86a] align-middle" />Resolved</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
          <div className="mb-2.5 flex items-center justify-between gap-2.5">
            <span className="text-[13px] font-extrabold text-[#5f7268]">{current.id}</span>
            <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${chip[statusTone[current.status]]}`}>{current.status}</span>
          </div>
          <h2 className="m-0 mb-1 text-2xl font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">{current.title}</h2>
          <p className="m-0 mb-4 text-sm text-[#5f7268]">{current.location}</p>
          <div className="mb-3.5 grid grid-cols-2 gap-3.5 border-y border-[#edf2ef] py-3.5">
            <div><span className="block text-[12px] font-bold uppercase tracking-[0.03em] text-[#7a8b83]">Category</span><p className="m-0 mt-1 text-sm font-bold text-[#1e3a2d]">{current.category}</p></div>
            <div><span className="block text-[12px] font-bold uppercase tracking-[0.03em] text-[#7a8b83]">Reported</span><p className="m-0 mt-1 text-sm font-bold text-[#1e3a2d]">{current.time}</p></div>
            <div><span className="block text-[12px] font-bold uppercase tracking-[0.03em] text-[#7a8b83]">AI confidence</span><p className="m-0 mt-1 text-sm font-bold text-[#1e3a2d]">{current.confidence}%</p></div>
            <div><span className="block text-[12px] font-bold uppercase tracking-[0.03em] text-[#7a8b83]">Assigned crew</span><p className="m-0 mt-1 text-sm font-bold text-[#1a7a42]">{current.crew || "Unassigned"}</p></div>
          </div>
          <p className="m-0 flex-1 text-sm leading-7 text-[#4f665b]">{current.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {current.status === "Pending" && <button className="inline-flex items-center gap-2 rounded-xl bg-[#1f8f4e] px-4 py-2.5 text-sm font-bold text-white shadow-[0_6px_14px_rgba(31,143,78,0.22)] hover:brightness-95" onClick={() => setStatus(current.id, "In Progress")}>Dispatch crew</button>}
            {current.status === "In Progress" && <button className="inline-flex items-center gap-2 rounded-xl bg-[#f39a2d] px-4 py-2.5 text-sm font-bold text-white shadow-[0_6px 14px_rgba(243,154,45,0.28)] hover:brightness-95" onClick={() => setStatus(current.id, "Resolved")}>Mark as resolved</button>}
            {current.status === "Resolved" && <span className="inline-flex items-center gap-2 rounded-lg bg-[#eaf6ef] px-3 py-2.5 text-sm font-bold text-[#1a7a42]"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>Cleanup verified</span>}
            <Link href={`/reports/${current.id}`} className="inline-flex items-center rounded-xl border border-[#b9d9c7] bg-white px-4 py-2.5 text-sm font-bold text-[#1a7a42] no-underline hover:bg-[#f7fcf9]">Open report</Link>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="m-0 text-xl font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Report queue</h2>
            <p className="m-0 mt-1 text-sm text-[#5f7268]">Incoming waste reports from citizens.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button key={f} className={`rounded-xl border px-3.5 py-2 text-[13px] font-bold transition ${filter === f ? "border-[#1f8f4e] bg-[#1f8f4e] text-white" : "border-[#d4e3da] bg-white text-[#557062] hover:bg-[#f7faf8]"}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="text-left text-[12px] font-bold uppercase tracking-[0.04em] text-[#5f7268]">
                {["ID","Issue","Location","Category","Status","Reported","Action"].map(h => <th key={h} className="border-b border-[#dbe9e1] px-3.5 py-3">{h}</th>)}
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id} className={`cursor-pointer border-b border-[#edf2ef] last:border-b-0 ${r.id === current.id ? "bg-[#f4faf7]" : "hover:bg-[#fafdfb]"}`} onClick={() => setSelected(r.id)}>
                  <td className="px-3.5 py-3.5 font-extrabold text-[#355243]">{r.id}</td>
                  <td className="px-3.5 py-3.5 font-bold text-[#173a2a]">{r.title}</td>
                  <td className="px-3.5 py-3.5 text-[#5f7268]">{r.location}</td>
                  <td className="px-3.5 py-3.5"><span className="inline-flex whitespace-nowrap rounded-lg border border-[#e3ece7] bg-[#f5f9f7] px-2.5 py-1.5 text-xs font-bold text-[#4f665b]">{r.category}</span></td>
                  <td className="px-3.5 py-3.5"><span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${chip[statusTone[r.status]]}`}>{r.status}</span></td>
                  <td className="px-3.5 py-3.5 text-[#5f7268]">{r.time}</td>
                  <td className="px-3.5 py-3.5">
                    {r.status === "Pending" ? (
                      <button className="rounded-lg bg-[#1f8f4e] px-3 py-2 text-xs font-bold text-white hover:brightness-95" onClick={(e) => { e.stopPropagation(); setStatus(r.id, "In Progress"); setSelected(r.id); }}>Dispatch</button>
                    ) : r.status === "In Progress" ? (
                      <button className="rounded-lg border border-[#b9d9c7] bg-white px-3 py-2 text-xs font-bold text-[#1a7a42] hover:bg-[#f7fcf9]" onClick={(e) => { e.stopPropagation(); setStatus(r.id, "Resolved"); setSelected(r.id); }}>Resolve</button>
                    ) : (
                      <span className="text-[13px] font-semibold text-[#5f7268]">Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
