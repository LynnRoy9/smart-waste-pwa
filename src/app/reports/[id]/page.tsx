import Link from "next/link";
import { notFound } from "next/navigation";
import { reports, statusTone } from "@/lib/data";

export default async function ReportDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const report = reports.find((r) => r.id === id);
  if (!report) return notFound();

  const steps = [
    { label: "Reported & AI classified", time: "08:12", done: true },
    { label: `Dispatched ${report.crew || "crew"}`, time: "08:19", done: report.status !== "Pending" },
    { label: "Crew on site / clearing", time: report.status === "Resolved" ? "09:05" : "Now", done: report.status === "Resolved", active: report.status === "In Progress" },
    { label: "Cleanup verified & resolved", time: report.status === "Resolved" ? "10:28" : "—", done: report.status === "Resolved" },
  ];

  return (
    <div className="container" style={{ paddingBottom: 30 }}>
      <div className="page-hero">
        <Link href="/updates" className="back-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m15 18-6-6 6-6"/></svg>
          Back to updates
        </Link>
        <div className="hero-row">
          <div>
            <p className="eyebrow plain" style={{ marginBottom: 8 }}>Report {report.id}</p>
            <h1 style={{ marginBottom: 8 }}>{report.title}</h1>
            <p>{report.location}</p>
          </div>
          <span className={`pill ${statusTone[report.status]}`} style={{ alignSelf: "flex-start" }}>{report.status}</span>
        </div>
      </div>

      <div className="detail-layout">
        <div className="main-col">
          <div className="card" style={{ padding: 24 }}>
            <div className="photo-placeholder">
              <div className="photo-inner">
                <svg width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#7fa993" strokeWidth="1.4"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
                <p style={{ margin: "10px 0 0", fontWeight: 700, color: "#567264" }}>Photo evidence</p>
                <p className="muted" style={{ margin: "4px 0 0", fontSize: 13 }}>{report.category} · captured at report location</p>
              </div>
              <span className="ai-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4"/></svg>
                AI: {report.category} ({report.confidence}%)
              </span>
            </div>

            <div className="detail-grid">
              <div className="detail-field"><span className="label">Category</span><p className="detail-val">{report.category}</p></div>
              <div className="detail-field"><span className="label">Coordinates</span><p className="detail-val">{report.coords}</p></div>
              <div className="detail-field"><span className="label">Reported by</span><p className="detail-val">{report.reporter}</p></div>
              <div className="detail-field"><span className="label">Reported</span><p className="detail-val">{report.time}</p></div>
            </div>

            <div style={{ marginTop: 18 }}>
              <span className="label">Citizen description</span>
              <p style={{ margin: "6px 0 0", color: "#355243", lineHeight: 1.7 }}>{report.description}</p>
            </div>
          </div>

          <div className="card" style={{ padding: 24, marginTop: 20 }}>
            <h2 className="section-title" style={{ marginBottom: 18 }}>Execution timeline</h2>
            <div className="timeline">
              {steps.map((s, i) => (
                <div key={i} className={`tl-item ${s.done ? "done" : ""} ${s.active ? "active" : ""}`}>
                  <div className="tl-rail">
                    <span className="tl-dot">
                      {s.done ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 6 9 17l-5-5"/></svg> : <span className="tl-dot-inner" />}
                    </span>
                    {i < steps.length - 1 && <span className="tl-line" />}
                  </div>
                  <div className="tl-body">
                    <p className="tl-label">{s.label}</p>
                    <p className="tl-time">{s.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="side-col">
          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800 }}>Assigned crew</h3>
            {report.crew ? (
              <div>
                <div className="crew-row">
                  <div className="crew-avatar"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg></div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 800, color: "#173a2a" }}>{report.crew}</p>
                    <p className="muted" style={{ margin: "2px 0 0", fontSize: 13 }}>Hysacam Douala</p>
                  </div>
                </div>
                <p className="muted" style={{ margin: "14px 0 0", fontSize: 13, lineHeight: 1.6 }}>
                  {report.status === "Resolved" ? "Cleanup completed and verified by the operator." : "Crew is handling this report. You'll be notified on resolution."}
                </p>
              </div>
            ) : (
              <p className="muted" style={{ margin: 0, fontSize: 14, lineHeight: 1.7 }}>No crew assigned yet. An operator will dispatch a crew shortly.</p>
            )}
          </div>

          <div className="card" style={{ padding: 22 }}>
            <h3 style={{ margin: "0 0 14px", fontSize: 16, fontWeight: 800 }}>Official replies</h3>
            <div className="reply">
              <div className="reply-head">
                <span className="reply-author">{report.crew || "EcoWatch Operator"}</span>
                <span className="muted" style={{ fontSize: 12 }}>{report.status === "Resolved" ? "2 hrs ago" : "6 min ago"}</span>
              </div>
              <p style={{ margin: 0, fontSize: 14, color: "#3f5a4d", lineHeight: 1.7 }}>
                {report.status === "Resolved"
                  ? "The area has been cleared and sanitized. Thank you for reporting this issue."
                  : report.status === "In Progress"
                  ? "We have received your report and a crew is on site. We'll confirm once cleanup is complete."
                  : "Your report has been received. We are reviewing it and will dispatch a crew soon."}
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .back-link { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 700; color: #1f8f4e; text-decoration: none; margin-bottom: 14px; }
        .back-link:hover { text-decoration: underline; }
        .hero-row { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; flex-wrap: wrap; }
        .detail-layout { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 24px; align-items: start; }
        .photo-placeholder { position: relative; background: linear-gradient(180deg, #eef6f1, #e6efe9); border: 1px solid #dbe8e1; border-radius: 12px; min-height: 260px; display: flex; align-items: center; justify-content: center; overflow: hidden; }
        .photo-inner { text-align: center; padding: 24px; }
        .ai-tag { position: absolute; top: 14px; left: 14px; display: inline-flex; align-items: center; gap: 8px; background: rgba(255,255,255,0.95); border: 1px solid #d7e7dd; color: #1a7a42; padding: 8px 12px; border-radius: 10px; font-size: 12px; font-weight: 800; box-shadow: 0 6px 14px rgba(22,48,36,0.06); }
        .detail-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; margin-top: 20px; padding-top: 18px; border-top: 1px solid #edf2ef; }
        .detail-field .label { margin-bottom: 4px; }
        .detail-val { margin: 0; font-size: 15px; font-weight: 700; color: #1e3a2d; }
        .timeline { display: flex; flex-direction: column; }
        .tl-item { display: flex; gap: 14px; min-height: 54px; }
        .tl-rail { display: flex; flex-direction: column; align-items: center; width: 28px; flex: 0 0 28px; }
        .tl-dot { width: 28px; height: 28px; border-radius: 50%; background: #eef2f0; border: 2px solid #d2ddd8; color: #fff; display: flex; align-items: center; justify-content: center; flex: 0 0 28px; position: relative; z-index: 1; }
        .tl-dot-inner { width: 8px; height: 8px; border-radius: 50%; background: #b7c8c0; }
        .tl-item.done .tl-dot { background: #1f8f4e; border-color: #1f8f4e; }
        .tl-item.active .tl-dot { background: #fff; border-color: #f39a2d; box-shadow: 0 0 0 4px rgba(243,154,45,0.12); }
        .tl-item.active .tl-dot-inner { background: #f39a2d; }
        .tl-line { width: 2px; flex: 1; background: #dbe6e1; margin: 4px 0; }
        .tl-item.done .tl-line { background: #9fd3b7; }
        .tl-body { padding: 2px 0 18px; }
        .tl-label { margin: 0; font-size: 14px; font-weight: 700; color: #5f7268; }
        .tl-item.done .tl-label, .tl-item.active .tl-label { color: #1e3a2d; }
        .tl-time { margin: 4px 0 0; font-size: 12px; color: #7a8b83; font-weight: 600; }
        .side-col { display: flex; flex-direction: column; gap: 20px; }
        .crew-row { display: flex; gap: 12px; align-items: center; }
        .crew-avatar { width: 44px; height: 44px; border-radius: 12px; background: #fff4e3; color: #d67d00; display: flex; align-items: center; justify-content: center; }
        .reply { background: #f7faf8; border: 1px solid #e6eeea; border-radius: 12px; padding: 14px; }
        .reply-head { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 8px; flex-wrap: wrap; }
        .reply-author { font-size: 13px; font-weight: 800; color: #1a7a42; }
        @media (max-width: 980px) { .detail-layout { grid-template-columns: 1fr; } }
        @media (max-width: 560px) { .detail-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
