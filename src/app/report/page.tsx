"use client";

import { useState } from "react";
import Link from "next/link";

const categories = ["Overflowing Bin", "Illegal Dumping", "Blocked Drain", "Street Litter", "Other"];

export default function ReportPage() {
  const [category, setCategory] = useState("Overflowing Bin");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("Marché Central, Akwa, Douala");
  const [photoName, setPhotoName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("EW-4100");

  const confidence = category === "Overflowing Bin" ? 94 : category === "Illegal Dumping" ? 91 : category === "Blocked Drain" ? 88 : 85;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRefId("EW-" + Math.floor(4100 + Math.random() * 900));
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  if (submitted) {
    return (
      <div className="container" style={{ padding: "40px 0 20px" }}>
        <div className="card" style={{ maxWidth: 680, margin: "20px auto", padding: "36px 28px", textAlign: "center" }}>
          <div style={{ width: 72, height: 72, borderRadius: 20, background: "#e7f5ec", color: "#1f8f4e", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
          </div>
          <p className="pill pill-green" style={{ marginBottom: 14 }}>Report submitted</p>
          <h1 style={{ fontSize: 30, margin: "0 0 10px", fontFamily: "var(--font-display), sans-serif", fontWeight: 800 }}>Thank you for keeping Douala clean</h1>
          <p className="muted" style={{ fontSize: 16, lineHeight: 1.7, maxWidth: 480, margin: "0 auto 10px" }}>
            Your report <strong style={{ color: "#1e3a2d" }}>{refId}</strong> was received. Hysacam operators have been notified and you&apos;ll get updates as it&apos;s handled.
          </p>
          <div className="card" style={{ textAlign: "left", padding: 18, margin: "22px 0", background: "#f8fcfa" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid #edf2ef" }}><span className="muted">Reference</span><strong>{refId}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid #edf2ef" }}><span className="muted">Category</span><strong>{category}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0", borderBottom: "1px solid #edf2ef" }}><span className="muted">Location</span><strong style={{ textAlign: "right" }}>{location}</strong></div>
            <div style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "8px 0" }}><span className="muted">AI classification</span><span className="pill pill-green">{category} ({confidence}%)</span></div>
          </div>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/updates" className="btn btn-green">View my updates</Link>
            <button className="btn btn-outline" onClick={() => { setSubmitted(false); setDescription(""); setPhotoName(null); }}>Report another issue</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingBottom: 30 }}>
      <div className="page-hero">
        <p className="eyebrow plain" style={{ marginBottom: 8 }}>Citizen report</p>
        <h1>Report a waste issue</h1>
        <p>Snap a photo, confirm the details, and we&apos;ll route it to the nearest Hysacam crew.</p>
      </div>

      <div className="report-layout">
        <form className="card form-card" onSubmit={onSubmit}>
          <div className="field">
            <label className="label" htmlFor="photo">Photo evidence</label>
            <label className="photo-drop" htmlFor="photo">
              <input id="photo" type="file" accept="image/*" capture="environment" style={{ display: "none" }} onChange={(e) => setPhotoName(e.target.files?.[0]?.name || null)} />
              <div className="photo-icon">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              </div>
              <div>
                <p style={{ margin: 0, fontWeight: 700, color: "#1e3a2d" }}>{photoName ? photoName : "Take a photo or upload"}</p>
                <p className="muted" style={{ margin: "4px 0 0", fontSize: 13 }}>{photoName ? "Photo attached — ready to submit" : "JPG or PNG. AI will classify the waste type."}</p>
              </div>
            </label>
            <div className="ai-note">
              <span className="ai-badge">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8"/></svg>
                AI detection
              </span>
              <span className="muted" style={{ fontSize: 13 }}>Suggested: <strong style={{ color: "#1a7a42" }}>{category}</strong> ({confidence}% confidence)</span>
            </div>
          </div>

          <div className="field">
            <label className="label">Waste category</label>
            <div className="cat-grid">
              {categories.map((c) => (
                <button key={c} type="button" className={`cat-btn ${category === c ? "active" : ""}`} onClick={() => setCategory(c)}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label className="label" htmlFor="location">Location</label>
            <div className="loc-row">
              <input id="location" className="input" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="Street, neighborhood, city" required />
              <button type="button" className="btn btn-outline btn-sm gps-btn" onClick={() => setLocation("4.0511° N, 9.7679° E (Akwa, Douala)")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/></svg>
                Use GPS
              </button>
            </div>
            <p className="muted" style={{ margin: "8px 0 0", fontSize: 12 }}>Tip: GPS gives crews the exact spot. You can adjust the address if needed.</p>
          </div>

          <div className="field">
            <label className="label" htmlFor="desc">Description (optional)</label>
            <textarea id="desc" className="textarea" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Add any helpful details (size, landmark, access notes)..." />
          </div>

          <button type="submit" className="btn btn-primary submit-btn">Submit waste report</button>
          <p className="muted" style={{ margin: "12px 0 0", fontSize: 12, textAlign: "center" }}>By submitting, you agree your report and photo will be shared with Hysacam operators for cleanup.</p>
        </form>

        <div className="side-col">
          <div className="card side-card">
            <h3 style={{ margin: "0 0 12px", fontSize: 16, fontWeight: 800 }}>What happens next</h3>
            <ul className="next-list">
              <li><span className="step-badge">1</span><span><strong>AI classifies</strong> your photo and tags the location.</span></li>
              <li><span className="step-badge">2</span><span><strong>Operators notified</strong> — the nearest Hysacam crew is dispatched.</span></li>
              <li><span className="step-badge">3</span><span><strong>You get updates</strong> as the report moves to resolved.</span></li>
            </ul>
          </div>
          <div className="card side-card tip">
            <div style={{ display: "flex", gap: 12 }}>
              <div className="icon-dot orange" style={{ width: 34, height: 34, flex: "0 0 34px" }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 4.5l-7.4 12.8A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7l-7.4-12.8a2 2 0 0 0-3.4 0z"/></svg>
              </div>
              <div>
                <p style={{ margin: "0 0 4px", fontWeight: 800, fontSize: 14 }}>For emergencies</p>
                <p className="muted" style={{ margin: 0, fontSize: 13, lineHeight: 1.6 }}>If waste is blocking a road or causing a health hazard, mark it clearly in the description so crews can prioritize it.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .report-layout { display: grid; grid-template-columns: minmax(0, 720px) minmax(0, 360px); gap: 24px; align-items: start; }
        .form-card { padding: 26px; }
        .photo-drop { display: flex; align-items: center; gap: 16px; padding: 20px; border: 1.5px dashed #b9d9c7; background: #f6fbf8; border-radius: 12px; cursor: pointer; }
        .photo-drop:hover { background: #f0f8f4; border-color: #8fc7a8; }
        .photo-icon { width: 56px; height: 56px; border-radius: 14px; background: #e7f5ec; color: #1f8f4e; display: flex; align-items: center; justify-content: center; flex: 0 0 56px; }
        .ai-note { margin-top: 12px; display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
        .ai-badge { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; background: #eaf6ef; color: #1a7a42; border-radius: 8px; font-size: 12px; font-weight: 700; }
        .cat-grid { display: flex; flex-wrap: wrap; gap: 10px; }
        .cat-btn { padding: 10px 16px; border-radius: 10px; border: 1px solid #ccddd3; background: #fff; font: inherit; font-size: 14px; font-weight: 700; color: #446153; cursor: pointer; }
        .cat-btn:hover { border-color: #9fcbaf; background: #f7fcf9; }
        .cat-btn.active { background: #1f8f4e; color: #fff; border-color: #1f8f4e; box-shadow: 0 4px 10px rgba(31,143,78,0.18); }
        .loc-row { display: flex; gap: 10px; align-items: stretch; }
        .gps-btn { white-space: nowrap; }
        .submit-btn { width: 100%; padding: 14px 20px; font-size: 16px; margin-top: 6px; }
        .side-col { display: flex; flex-direction: column; gap: 16px; }
        .side-card { padding: 22px; }
        .side-card.tip { background: #fffbf4; border-color: #f2e3c9; }
        .next-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
        .next-list li { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; line-height: 1.6; color: #4f665b; }
        .step-badge { width: 24px; height: 24px; border-radius: 8px; background: #e7f5ec; color: #1a7a42; font-size: 12px; font-weight: 800; display: inline-flex; align-items: center; justify-content: center; flex: 0 0 24px; }
        @media (max-width: 980px) { .report-layout { grid-template-columns: 1fr; } .side-col { order: -1; } }
        @media (max-width: 560px) { .form-card { padding: 20px; } .loc-row { flex-direction: column; } .gps-btn { align-self: flex-start; } }
      `}</style>
    </div>
  );
}
