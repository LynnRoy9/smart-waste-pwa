import { PageHero } from "@/components/ui/PageHero";
import { cities, reports } from "@/lib/data";

export default function AdminPage() {
  const totalCitizens = cities.reduce((a, c) => a + c.citizens, 0);
  const open = reports.filter((r) => r.status !== "Resolved").length;
  const resolvedPct = Math.round((reports.filter((r) => r.status === "Resolved").length / reports.length) * 100);
  const inProgressPct = Math.round((reports.filter((r) => r.status === "In Progress").length / reports.length) * 100);
  const pendingPct = 100 - resolvedPct - inProgressPct;

  const stats = [
    { label: "Total citizens", value: totalCitizens.toLocaleString(), delta: "+12% this month", deltaCls: "text-[#1a7a42]", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>, iconCls: "bg-[#e6f5ec] text-[#1f8f4e]" },
    { label: "Reports received", value: String(reports.length * 217), delta: "+8% this week", deltaCls: "text-[#1a7a42]", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8"/></svg>, iconCls: "bg-[#fff1dc] text-[#e08a10]" },
    { label: "Cleanup rate", value: `${resolvedPct}%`, delta: "Target 92%", deltaCls: "text-[#c96f00]", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>, iconCls: "bg-[#e6f5ec] text-[#1f8f4e]" },
    { label: "Open issues", value: String(open * 18), delta: "Needs attention", deltaCls: "text-[#c96f00]", icon: <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M12 8v4l2 2"/></svg>, iconCls: "bg-[#fff1dc] text-[#e08a10]" },
  ];

  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8 sm:w-[min(1180px,calc(100%-48px))]">
      <PageHero
        eyebrow="Administration"
        title="Municipal waste command"
        description="Monitor city coverage, citizen reports, and cleanup performance at a glance."
        align="between"
        action={
          <button className="inline-flex items-center gap-2 rounded-xl bg-[#1f8f4e] px-5 py-3 text-[15px] font-bold text-white shadow-[0_6px_14px_rgba(31,143,78,0.22)] transition hover:brightness-95">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
            Export city report
          </button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-[#5f7268]">
              <span className={`inline-flex h-7 w-7 flex-none items-center justify-center rounded-lg ${s.iconCls}`}>{s.icon}</span>
              {s.label}
            </div>
            <div className="mt-2 text-[34px] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">{s.value}</div>
            <div className={`text-[13px] font-bold ${s.deltaCls}`}>{s.delta}</div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid items-start gap-5 xl:grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)]">
        <div className="rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
          <div className="mb-2.5 flex flex-wrap items-start justify-between gap-4">
            <div>
              <h2 className="m-0 text-xl font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">City coverage</h2>
              <p className="m-0 mt-1 text-sm text-[#5f7268]">Performance across registered municipalities.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#e3ece7] bg-[#f7faf8] px-2.5 py-1.5 text-xs font-bold text-[#557062]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
              Live overview
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="text-left text-[12px] font-bold uppercase tracking-[0.04em] text-[#5f7268]">
                  {["City", "Citizens", "Open reports", "Crews active", "Resolved", "Action"].map((h) => <th key={h} className="border-b border-[#dbe9e1] px-3.5 py-3">{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {cities.map((c) => (
                  <tr key={c.city} className="border-b border-[#edf2ef] last:border-b-0">
                    <td className="px-3.5 py-3.5"><div className="flex items-center gap-2.5"><span className="h-2.5 w-2.5 rounded-full bg-[#2fb86a] shadow-[0_0_0_4px_rgba(47,184,106,0.12)]" /><strong className="text-[#1e3a2d]">{c.city}</strong></div></td>
                    <td className="px-3.5 py-3.5 text-[#3f5a4d]">{c.citizens.toLocaleString()}</td>
                    <td className="px-3.5 py-3.5"><span className="inline-flex min-w-[34px] items-center justify-center rounded-full bg-[#fff4e3] px-2.5 py-1 text-xs font-extrabold text-[#c96f00]">{c.open}</span></td>
                    <td className="px-3.5 py-3.5 text-[#3f5a4d]">{c.crews}</td>
                    <td className="px-3.5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#e9efec]"><span className="block h-full rounded-full bg-gradient-to-r from-[#2fb86a] to-[#1f8f4e]" style={{ width: `${c.resolved}%` }} /></div>
                        <span className="min-w-[44px] text-[13px] font-extrabold text-[#1a7a42]">{c.resolved}%</span>
                      </div>
                    </td>
                    <td className="px-3.5 py-3.5"><button className="rounded-lg border border-[#b9d9c7] bg-white px-3 py-2 text-xs font-bold text-[#1a7a42] hover:bg-[#f7fcf9]">Manage</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <h2 className="m-0 mb-3.5 text-xl font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Resolution snapshot</h2>
            <div className="relative mx-auto my-2 h-[180px] w-[180px]">
              <svg viewBox="0 0 120 120" className="h-full w-full">
                <circle cx="60" cy="60" r="48" fill="none" stroke="#edf2ef" strokeWidth="14" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#1f8f4e" strokeWidth="14" strokeDasharray={`${resolvedPct * 3.02} ${302 - resolvedPct * 3.02}`} strokeLinecap="round" transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#f39a2d" strokeWidth="14" strokeDasharray={`${inProgressPct * 3.02} 302`} strokeDashoffset={`${-resolvedPct * 3.02}`} strokeLinecap="round" transform="rotate(-90 60 60)" />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <strong className="text-[30px] font-[800] leading-none text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">{resolvedPct}%</strong>
                <span className="mt-1 text-[13px] font-semibold text-[#6a7f74]">resolved</span>
              </div>
            </div>
            <div className="mt-4 flex flex-col gap-2.5">
              <div className="flex items-center gap-2.5 text-sm text-[#4f665b]"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#1f8f4e]" />Resolved <strong className="ml-auto text-[#173a2a]">{resolvedPct}%</strong></div>
              <div className="flex items-center gap-2.5 text-sm text-[#4f665b]"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#f39a2d]" />In progress <strong className="ml-auto text-[#173a2a]">{inProgressPct}%</strong></div>
              <div className="flex items-center gap-2.5 text-sm text-[#4f665b]"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#d7e2dc]" />Pending <strong className="ml-auto text-[#173a2a]">{pendingPct}%</strong></div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <h2 className="m-0 mb-3 text-xl font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Recent activity</h2>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {[
                { dot: "bg-[#2fb86a]", text: <><strong className="text-[#1e3a2d]">EW-4079</strong> marked resolved by Crew #3 <em className="ml-1 text-xs not-italic text-[#7a8b83]">1h ago</em></> },
                { dot: "bg-[#f39a2d]", text: <><strong className="text-[#1e3a2d]">EW-4092</strong> dispatched to Crew #14 <em className="ml-1 text-xs not-italic text-[#7a8b83]">8m ago</em></> },
                { dot: "bg-[#dc5a4a]", text: <><strong className="text-[#1e3a2d]">EW-4091</strong> new urgent report in Bonanjo <em className="ml-1 text-xs not-italic text-[#7a8b83]">25m ago</em></> },
                { dot: "bg-[#2fb86a]", text: <><strong className="text-[#1e3a2d]">Yaoundé</strong> weekly target reached <em className="ml-1 text-xs not-italic text-[#7a8b83]">Today</em></> },
              ].map((a, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-6 text-[#4f665b]">
                  <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${a.dot}`} />
                  <span>{a.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
