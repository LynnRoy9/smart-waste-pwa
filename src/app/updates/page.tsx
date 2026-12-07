import Link from "next/link";
import { reports, statusTone } from "@/lib/data";

export default function UpdatesPage() {
  return (
    <div className="container" style={{ paddingBottom: 30 }}>
      <div className="page-hero">
        <p className="eyebrow plain" style={{ marginBottom: 8 }}>Citizen updates</p>
        <h1>My waste reports</h1>
        <p>Track the status of issues you&apos;ve reported and see replies from cleanup crews.</p>
      </div>

      <div className="summary-row">
        <div className="summary-pill"><span className="num">{reports.length}</span> Total reports</div>
        <div className="summary-pill"><span className="num orange">{reports.filter(r => r.status === "Pending").length}</span> Pending</div>
        <div className="summary-pill"><span className="num green">{reports.filter(r => r.status === "In Progress").length}</span> In progress</div>
        <div className="summary-pill"><span className="num mutedn">{reports.filter(r => r.status === "Resolved").length}</span> Resolved</div>
      </div>

      <div className="list">
        {reports.map((r) => (
          <Link href={`/reports/${r.id}`} key={r.id} className="card report-card">
            <div className="report-top">
              <div className="report-id-row">
                <span className="report-id">{r.id}</span>
                <span className={`pill ${statusTone[r.status]}`}>{r.status}</span>
              </div>
              <span className="muted" style={{ fontSize: 13 }}>{r.time}</span>
            </div>
            <h2 className="report-title">{r.title}</h2>
            <p className="muted" style={{ margin: "0 0 12px", fontSize: 14 }}>{r.location}</p>
            <div className="report-meta">
              <span className="meta-chip">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><path d="M7 7h.01"/></svg>
                {r.category}
              </span>
              <span className="meta-chip ai">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>
                AI {r.confidence}%
              </span>
              {r.crew && <span className="meta-chip crew">{r.crew}</span>}
            </div>
            <div className="report-foot">
              <span className="view-link">View details <span aria-hidden>→</span></span>
            </div>
          </Link>
        ))}
      </div>

      <style>{`
        .summary-row { display: flex; gap: 12px; flex-wrap: wrap; margin: 8px 0 22px; }
        .summary-pill { background: #fff; border: 1px solid #dbe8e1; border-radius: 10px; padding: 10px 16px; font-size: 14px; font-weight: 600; color: #4f665b; display: inline-flex; align-items: center; gap: 8px; }
        .summary-pill .num { font-weight: 800; font-size: 18px; color: #173a2a; font-family: var(--font-display), sans-serif; }
        .summary-pill .num.orange { color: #d67d00; }
        .summary-pill .num.green { color: #1a7a42; }
        .summary-pill .num.mutedn { color: #6a7f74; }
        .list { display: grid; gap: 16px; }
        .report-card { display: block; padding: 22px; text-decoration: none; transition: transform .1s ease, box-shadow .15s ease; }
        .report-card:hover { transform: translateY(-1px); box-shadow: 0 10px 24px rgba(22,48,36,0.07); }
        .report-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; margin-bottom: 10px; }
        .report-id-row { display: flex; align-items: center; gap: 10px; }
        .report-id { font-size: 13px; font-weight: 800; color: #5f7268; letter-spacing: .02em; }
        .report-title { margin: 0 0 4px; font-size: 20px; font-weight: 800; color: #173a2a; font-family: var(--font-display), sans-serif; }
        .report-meta { display: flex; gap: 10px; flex-wrap: wrap; }
        .meta-chip { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; background: #f5f9f7; border: 1px solid #e3ece7; color: #4f665b; border-radius: 8px; font-size: 12px; font-weight: 700; }
        .meta-chip.ai { background: #eaf6ef; border-color: #d3e8da; color: #1a7a42; }
        .meta-chip.crew { background: #fff7ec; border-color: #f2e3c9; color: #b86a00; }
        .report-foot { margin-top: 16px; padding-top: 14px; border-top: 1px solid #edf2ef; }
        .view-link { font-size: 14px; font-weight: 700; color: #1f8f4e; }
      `}</style>
    </div>
  );
}
