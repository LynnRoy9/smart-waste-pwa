import Link from "next/link";
import { notFound } from "next/navigation";
import { reports, statusTone } from "@/lib/data";

const statusChip: Record<string, string> = { "pill-green": "bg-[#e6f5ec] text-[#1a7a42]", "pill-orange": "bg-[#fff1dc] text-[#c96f00]", "pill-gray": "bg-[#eef2f0] text-[#5f7268]", "pill-red": "bg-[#fdeae8] text-[#c94a3a]" };

export default async function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = reports.find((r) => r.id === id);
  if (!report) return notFound();
  const steps = [
    { label: "Reported and AI classified", time: "08:12", done: true },
    { label: `Dispatched ${report.crew || "crew"}`, time: "08:19", done: report.status !== "Pending" },
    { label: "Crew on site / clearing", time: report.status === "Resolved" ? "09:05" : "Now", done: report.status === "Resolved", active: report.status === "In Progress" },
    { label: "Cleanup verified and resolved", time: report.status === "Resolved" ? "10:28" : "—", done: report.status === "Resolved" },
  ];

  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8 sm:w-[min(1180px,calc(100%-48px))]">
      <div className="py-7 pb-2">
        <Link href="/updates" className="mb-3.5 inline-flex items-center gap-2 text-sm font-bold text-[#1f8f4e] no-underline hover:underline">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6"/></svg>
          Back to updates
        </Link>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Report {report.id}</p>
            <h1 className="m-0 mb-2 text-[clamp(26px,4vw,38px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">{report.title}</h1>
            <p className="m-0 text-[16px] text-[#5f7268]">{report.location}</p>
          </div>
          <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${statusChip[statusTone[report.status]]}`}>{report.status}</span>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div>
          <div className="rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-6">
            <div className="relative flex min-h-[260px] items-center justify-center overflow-hidden rounded-xl border border-[#dbe8e1] bg-gradient-to-b from-[#eef6f1] to-[#e6efe9]">
              <div className="p-6 text-center">
                <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#7fa993" strokeWidth="1.4" className="mx-auto"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <p className="m-0 mt-2.5 font-bold text-[#567264]">Photo evidence</p>
                <p className="m-0 mt-1 text-[13px] text-[#5f7268]">{report.category} · captured at report location</p>
              </div>
              <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-2 rounded-xl border border-[#d7e7dd] bg-white/95 px-3 py-2 text-[12px] font-extrabold text-[#1a7a42] shadow-[0_6px_14px_rgba(22,48,36,0.06)]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4"/></svg>
                AI: {report.category} ({report.confidence}%)
              </span>
            </div>

            <div className="mt-5 grid gap-4 border-t border-[#edf2ef] pt-5 sm:grid-cols-2">
              {([["Category", report.category], ["Coordinates", report.coords], ["Reported by", report.reporter], ["Reported", report.time]] as const).map(([k, v]) => (
                <div key={k}>
                  <span className="block text-[13px] font-bold text-[#355243]">{k}</span>
                  <p className="m-0 mt-1 text-[15px] font-bold text-[#1e3a2d]">{v}</p>
                </div>
              ))}
            </div>
            <div className="mt-5">
              <span className="block text-[13px] font-bold text-[#355243]">Citizen description</span>
              <p className="m-0 mt-1.5 leading-7 text-[#355243]">{report.description}</p>
            </div>
          </div>

          <div className="mt-5 rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-6">
            <h2 className="m-0 mb-5 text-[20px] font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Execution timeline</h2>
            <div className="flex flex-col">
              {steps.map((s, i) => (
                <div key={i} className="flex min-h-[54px] gap-3.5">
                  <div className="flex w-7 flex-none flex-col items-center">
                    <span className={`relative z-10 flex h-7 w-7 flex-none items-center justify-center rounded-full border-2 ${s.done ? "border-[#1f8f4e] bg-[#1f8f4e] text-white" : s.active ? "border-[#f39a2d] bg-white shadow-[0_0_0_4px_rgba(243,154,45,0.12)]" : "border-[#d2ddd8] bg-[#eef2f0]"}`}>
                      {s.done ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5"/></svg> : <span className={`h-2 w-2 rounded-full ${s.active ? "bg-[#f39a2d]" : "bg-[#b7c8c0]"}`} />}
                    </span>
                    {i < steps.length - 1 && <span className={`my-1 w-0.5 flex-1 ${s.done ? "bg-[#9fd3b7]" : "bg-[#dbe6e1]"}`} />}
                  </div>
                  <div className="pb-5 pt-0.5">
                    <p className={`m-0 text-sm font-bold ${s.done || s.active ? "text-[#1e3a2d]" : "text-[#5f7268]"}`}>{s.label}</p>
                    <p className="m-0 mt-1 text-xs font-semibold text-[#7a8b83]">{s.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <h3 className="m-0 mb-4 text-base font-[800] text-[#163024]">Assigned crew</h3>
            {report.crew ? (
              <div>
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#fff4e3] text-[#d67d00]"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg></div>
                  <div><p className="m-0 font-extrabold text-[#173a2a]">{report.crew}</p><p className="m-0 mt-0.5 text-[13px] text-[#5f7268]">Hysacam Douala</p></div>
                </div>
                <p className="m-0 mt-3.5 text-[13px] leading-6 text-[#5f7268]">{report.status === "Resolved" ? "Cleanup completed and verified by the operator." : "Crew is handling this report. You'll be notified on resolution."}</p>
              </div>
            ) : <p className="m-0 text-sm leading-7 text-[#5f7268]">No crew assigned yet. An operator will dispatch a crew shortly.</p>}
          </div>
          <div className="rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <h3 className="m-0 mb-4 text-base font-[800] text-[#163024]">Official replies</h3>
            <div className="rounded-xl border border-[#e6eeea] bg-[#f7faf8] p-3.5">
              <div className="mb-2 flex flex-wrap justify-between gap-2.5">
                <span className="text-[13px] font-extrabold text-[#1a7a42]">{report.crew || "EcoWatch Operator"}</span>
                <span className="text-xs text-[#5f7268]">{report.status === "Resolved" ? "2 hrs ago" : "6 min ago"}</span>
              </div>
              <p className="m-0 text-sm leading-7 text-[#3f5a4d]">
                {report.status === "Resolved" ? "The area has been cleared and sanitized. Thank you for reporting this issue." : report.status === "In Progress" ? "We have received your report and a crew is on site. We'll confirm once cleanup is complete." : "Your report has been received. We are reviewing it and will dispatch a crew soon."}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
