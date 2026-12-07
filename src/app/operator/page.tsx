"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { reports, statusTone, type ReportStatus } from "@/lib/data";

const filters: Array<"All" | ReportStatus> = ["All", "Pending", "In Progress", "Resolved"];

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
    <div className="container" style={{ paddingBottom: 30 }}>
      <div className="page-hero">
        <p className="eyebrow plain" style={{ marginBottom: 8 }}>Hysacam operator</p>
        <h1>Map &amp; executions</h1>
        <p>Monitor incoming reports, dispatch crews, and resolve waste issues across the city.</p>
      </div>

      <div className="op-layout">
        <div className="card map-card">
          <div className="map-head">
            <div>
              <h2 className="section-title">Live operations map</h2>
              <p className="muted" style={{ margin: 0, fontSize: 14 }}>Douala metropolitan area · {items.filter(i=>i.status!=="Resolved").length} active issues</p>
            </div>
            <span className="pill pill-green"><span className="dot-live" />Live</span>
          </div>
          <div className="map-wrap">
            <svg viewBox="0 0 800 420" className="map-svg" role="img" aria-label="Operations map of Douala with report pins">
              <defs>
                <pattern id="opgrid" width="48" height="48" patternUnits="userSpaceOnUse">
                  <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#d5e7dc" strokeWidth="1"/>
                </pattern>
              </defs>
              <rect width="800" height="420" fill="#edf6f1"/>
              <rect width="800" height="420" fill="url(#opgrid)"/>
              <path d="M0 290 C120 270 190 220 300 240 C420 260 500 170 650 190 C700 197 760 180 800 165" fill="none" stroke="#cfe3d7" strokeWidth="26" strokeLinecap="round"/>
              <path d="M120 0 L150 170 L260 210 L320 420" fill="none" stroke="#fff" strokeWidth="14"/>
              <path d="M420 0 L390 160 L540 210 L560 420" fill="none" stroke="#fff" strokeWidth="14"/>
              <path d="M640 0 L620 150 L700 220 L720 420" fill="none" stroke="#fff" strokeWidth="10"/>
              <path d="M0 140 L200 150 L420 120 L800 140" fill="none" stroke="#fff" strokeWidth="14"/>
              <path d="M0 320 L180 300 L360 340 L800 300" fill="none" stroke="#fff" strokeWidth="10"/>
              <path d="M120 0 L150 170 L260 210 L320 420" fill="none" stroke="#bfd6ca" strokeWidth="5"/>
              <path d="M420 0 L390 160 L540 210 L560 420" fill="none" stroke="#bfd6ca" strokeWidth="5"/>
              <path d="M640 0 L620 150 L700 220 L720 420" fill="none" stroke="#bfd6ca" strokeWidth="4"/>
              <path d="M0 140 L200 150 L420 120 L800 140" fill="none" stroke="#bfd6ca" strokeWidth="5"/>
              <path d="M0 320 L180 300 L360 340 L800 300" fill="none" stroke="#bfd6ca" strokeWidth="4"/>
              <text x="250" y="110" fontSize="13" fill="#7a9588" fontWeight="700">AKWA</text>
              <text x="470" y="260" fontSize="13" fill="#7a9588" fontWeight="700">BONANJO</text>
              <text x="560" y="120" fontSize="13" fill="#7a9588" fontWeight="700">BASSA</text>
              <text x="110" y="340" fontSize="13" fill="#7a9588" fontWeight="700">MBOPPI</text>

              {[
                { x: 290, y: 150, c: "#f39a2d", id: "EW-4092" },
                { x: 500, y: 290, c: "#dc5a4a", id: "EW-4091" },
                { x: 590, y: 150, c: "#f39a2d", id: "EW-4088" },
                { x: 360, y: 90, c: "#1f8f4e", id: "EW-4085" },
                { x: 160, y: 320, c: "#1f8f4e", id: "EW-4079" },
              ].map((p) => (
                <g key={p.id} transform={`translate(${p.x},${p.y})`} onClick={() => setSelected(p.id)} style={{ cursor: "pointer" }}>
                  <circle r="18" fill={p.c} opacity="0.18" />
                  <path d="M12 0C6.5 0 2 4.5 2 10c0 7.5 10 17 10 17s10-9.5 10-17c0-5.5-4.5-10-10-10z" fill={p.c} stroke="#fff" strokeWidth="2"/>
                  <circle cx="12" cy="10" r="4" fill="#fff"/>
                </g>
              ))}
            </svg>
            <div className="map-legend">
              <span><i className="lg r" />Pending</span>
              <span><i className="lg o" />In progress</span>
              <span><i className="lg g" />Resolved</span>
            </div>
          </div>
        </div>

        <div className="card detail-card">
          <div className="detail-head">
            <span className="report-id">{current.id}</span>
            <span className={`pill ${statusTone[current.status]}`}>{current.status}</span>
          </div>
          <h2 className="detail-title">{current.title}</h2>
          <p className="muted" style={{ margin: "0 0 14px", fontSize: 14 }}>{current.location}</p>
          <div className="detail-meta">
            <div><span className="label">Category</span><p className="meta-val">{current.category}</p></div>
            <div><span className="label">AI confidence</span><p className="meta-val green">{current.confidence}%</p></div>
            <div><span className="label">Reported</span><p className="meta-val">{current.time}</p></div>
            <div><span className="label">Crew</span><p className="meta-val">{current.crew || "Unassigned"}</p></div>
          </div>
          <p className="desc">{current.description}</p>
          <div className="actions">
            {current.status === "Pending" && (
              <button className="btn btn-green" onClick={() => setStatus(current.id, "In Progress")}>Dispatch crew</button>
            )}
            {current.status === "In Progress" && (
              <button className="btn btn-primary" onClick={() => setStatus(current.id, "Resolved")}>Mark resolved</button>
            )}
            {current.status === "Resolved" && (
              <span className="pill pill-green" style={{ padding: "10px 16px" }}>✓ Cleanup verified</span>
            )}
            <Link href={`/reports/${current.id}`} className="btn btn-outline">Open details</Link>
          </div>
        </div>
      </div>

      <div className="card queue-card">
        <div className="queue-head">
          <div>
            <h2 className="section-title">Complaints queue</h2>
            <p className="muted" style={{ margin: 0, fontSize: 14 }}>Newest reports first · click a row to focus on the map</p>
          </div>
          <div className="filters">
            {filters.map((f) => (
              <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>{f}</button>
            ))}
          </div>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>ID</th><th>Issue</th><th>Location</th><th>Category</th><th>Status</th><th>Reported</th><th>Action</th></tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id} className={r.id === current.id ? "selected" : ""} onClick={() => setSelected(r.id)} style={{ cursor: "pointer" }}>
                  <td style={{ fontWeight: 800, color: "#355243" }}>{r.id}</td>
                  <td style={{ fontWeight: 700, color: "#173a2a" }}>{r.title}</td>
                  <td className="muted">{r.location}</td>
                  <td><span className="meta-chip">{r.category}</span></td>
                  <td><span className={`pill ${statusTone[r.status]}`}>{r.status}</span></td>
                  <td className="muted">{r.time}</td>
                  <td>
                    {r.status === "Pending" ? (
                      <button className="btn btn-green btn-sm" onClick={(e) => { e.stopPropagation(); setStatus(r.id, "In Progress"); setSelected(r.id); }}>Dispatch</button>
                    ) : r.status === "In Progress" ? (
                      <button className="btn btn-outline btn-sm" onClick={(e) => { e.stopPropagation(); setStatus(r.id, "Resolved"); setSelected(r.id); }}>Resolve</button>
                    ) : (
                      <span className="muted" style={{ fontSize: 13, fontWeight: 600 }}>Done</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style jsx>{`
        .op-layout { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 20px; align-items: stretch; margin-bottom: 20px; }
        .map-card { padding: 20px; }
        .map-head { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; margin-bottom: 14px; flex-wrap: wrap; }
        .dot-live { width: 7px; height: 7px; background: #2fb86a; border-radius: 50%; display: inline-block; }
        .map-wrap { position: relative; border-radius: 12px; overflow: hidden; border: 1px solid #dbe8e1; }
        .map-svg { width: 100%; height: auto; display: block; }
        .map-legend { position: absolute; right: 14px; bottom: 14px; background: rgba(255,255,255,0.96); border: 1px solid #dbe8e1; border-radius: 10px; padding: 10px 14px; display: flex; gap: 14px; font-size: 12px; font-weight: 700; color: #4f665b; box-shadow: 0 6px 14px rgba(22,48,36,0.06); }
        .lg { display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 6px; vertical-align: middle; }
        .lg.r { background: #dc5a4a; } .lg.o { background: #f39a2d; } .lg.g { background: #2fb86a; }
        .detail-card { padding: 24px; display: flex; flex-direction: column; }
        .detail-head { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 10px; }
        .report-id { font-size: 13px; font-weight: 800; color: #5f7268; }
        .detail-title { margin: 0 0 4px; font-size: 24px; font-weight: 800; font-family: var(--font-display), sans-serif; color: #173a2a; }
        .detail-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; padding: 14px 0; border-top: 1px solid #edf2ef; border-bottom: 1px solid #edf2ef; margin-bottom: 14px; }
        .meta-val { margin: 4px 0 0; font-size: 14px; font-weight: 700; color: #1e3a2d; }
        .meta-val.green { color: #1a7a42; }
        .desc { margin: 0; font-size: 14px; line-height: 1.7; color: #4f665b; flex: 1; }
        .actions { display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px; align-items: center; }
        .queue-card { padding: 20px; }
        .queue-head { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; margin-bottom: 16px; flex-wrap: wrap; }
        .filters { display: flex; gap: 8px; flex-wrap: wrap; }
        .filter-btn { padding: 9px 14px; border-radius: 10px; border: 1px solid #d4e3da; background: #fff; font: inherit; font-size: 13px; font-weight: 700; color: #557062; cursor: pointer; }
        .filter-btn.active { background: #1f8f4e; color: #fff; border-color: #1f8f4e; }
        .meta-chip { display: inline-flex; padding: 5px 10px; background: #f5f9f7; border: 1px solid #e3ece7; color: #4f665b; border-radius: 8px; font-size: 12px; font-weight: 700; white-space: nowrap; }
        tr.selected td { background: #f4faf7; }
        @media (max-width: 1100px) { .op-layout { grid-template-columns: 1fr; } }
        @media (max-width: 700px) { .detail-meta { grid-template-columns: 1fr 1fr; } .map-legend { position: static; margin-top: 10px; border-radius: 0 0 12px 12px; border-top: 0; } .map-wrap { border-radius: 12px 12px 0 0; } }
      `}</style>
    </div>
  );
}
