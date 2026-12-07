import Link from "next/link";
import { reports, statusTone } from "@/lib/data";

export default function Home() {
  const recent = reports.slice(0, 4);
  return (
    <div>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" />Smart Waste Management for Cameroon</p>
            <h1>Clean streets start with a <span className="hl-green">quick</span> <span className="hl-orange">report.</span></h1>
            <p className="hero-lead">
              EcoWatch connects citizens, Hysacam operators, and city administrators so waste issues are reported,
              tracked, and resolved faster — building cleaner, healthier neighborhoods.
            </p>
            <div className="hero-actions">
              <Link href="/report" className="btn btn-primary">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
                Report Waste Now
              </Link>
              <Link href="/updates" className="btn btn-outline">Track My Reports</Link>
            </div>
            <div className="hero-trust">
              <div className="trust-item"><strong>48k+</strong><span>Citizens</span></div>
              <div className="trust-item"><strong>12</strong><span>Cities</span></div>
              <div className="trust-item"><strong>4.2h</strong><span>Avg. resolution</span></div>
            </div>
          </div>

          <div className="hero-panel card">
            <div className="panel-head">
              <div>
                <p className="panel-kicker">Neighborhood Pulse</p>
                <h2 className="panel-title">Live reports near you</h2>
              </div>
              <span className="pill pill-green"><span className="dot-live" />Live</span>
            </div>
            <div className="panel-map" aria-label="Map preview showing report locations">
              <svg viewBox="0 0 520 300" className="map-svg" role="img" aria-label="Stylized city map with report pins">
                <defs>
                  <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#d7e8de" strokeWidth="1"/>
                  </pattern>
                </defs>
                <rect width="520" height="300" fill="#eef7f1"/>
                <rect width="520" height="300" fill="url(#grid)"/>
                <path d="M0 210 C80 200 120 150 200 160 C280 170 320 120 420 130 C460 134 490 120 520 110" fill="none" stroke="#cfe3d7" strokeWidth="18" strokeLinecap="round"/>
                <path d="M60 0 L80 120 L160 140 L220 300" fill="none" stroke="#fff" strokeWidth="10"/>
                <path d="M260 0 L240 110 L340 150 L360 300" fill="none" stroke="#fff" strokeWidth="10"/>
                <path d="M0 90 L140 100 L260 80 L520 95" fill="none" stroke="#fff" strokeWidth="10"/>
                <path d="M60 0 L80 120 L160 140 L220 300" fill="none" stroke="#bfd6ca" strokeWidth="4"/>
                <path d="M260 0 L240 110 L340 150 L360 300" fill="none" stroke="#bfd6ca" strokeWidth="4"/>
                <path d="M0 90 L140 100 L260 80 L520 95" fill="none" stroke="#bfd6ca" strokeWidth="4"/>
                <g transform="translate(170,120)">
                  <path d="M16 0C9 0 3 6 3 13c0 10 13 23 13 23s13-13 13-23C29 6 23 0 16 0z" fill="#f39a2d"/>
                  <circle cx="16" cy="13" r="5" fill="#fff"/>
                </g>
                <g transform="translate(340,90)">
                  <path d="M16 0C9 0 3 6 3 13c0 10 13 23 13 23s13-13 13-23C29 6 23 0 16 0z" fill="#1f8f4e"/>
                  <circle cx="16" cy="13" r="5" fill="#fff"/>
                </g>
                <g transform="translate(110,200)">
                  <path d="M14 0C8 0 3 5 3 11c0 8 11 19 11 19s11-11 11-19C25 5 20 0 14 0z" fill="#1f8f4e"/>
                  <circle cx="14" cy="11" r="4.5" fill="#fff"/>
                </g>
                <g transform="translate(400,190)">
                  <path d="M14 0C8 0 3 5 3 11c0 8 11 19 11 19s11-11 11-19C25 5 20 0 14 0z" fill="#dc5a4a"/>
                  <circle cx="14" cy="11" r="4.5" fill="#fff"/>
                </g>
              </svg>
              <div className="map-badge">
                <span className="map-badge-dot" />
                <span><strong>4</strong> active reports nearby</span>
              </div>
            </div>
            <div className="panel-list">
              {recent.map((r) => (
                <Link href={`/reports/${r.id}`} key={r.id} className="panel-row">
                  <span className={`status-dot ${r.status === "Resolved" ? "g" : r.status === "In Progress" ? "o" : "r"}`} />
                  <span className="panel-row-main">
                    <span className="panel-row-title">{r.title}</span>
                    <span className="panel-row-loc">{r.location}</span>
                  </span>
                  <span className={`pill ${statusTone[r.status]}`}>{r.status}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow plain">How it works</p>
              <h2 className="section-title big">From report to clean street in 3 steps</h2>
            </div>
          </div>
          <div className="steps">
            <div className="step card">
              <div className="step-icon orange">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              </div>
              <p className="step-num">01</p>
              <h3>Snap &amp; report</h3>
              <p className="muted">Take a photo of the waste issue. Our AI classifies it and tags the location automatically.</p>
            </div>
            <div className="step card">
              <div className="step-icon green">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>
              </div>
              <p className="step-num">02</p>
              <h3>Crew dispatched</h3>
              <p className="muted">Hysacam operators receive the alert, see it on the map, and dispatch the nearest crew.</p>
            </div>
            <div className="step card">
              <div className="step-icon green">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
              </div>
              <p className="step-num">03</p>
              <h3>Tracked to resolved</h3>
              <p className="muted">Follow the cleanup in real time and get notified when your neighborhood is clean again.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container impact">
          <div>
            <p className="eyebrow plain">Built for every role</p>
            <h2 className="section-title big">One platform, three powerful views</h2>
            <p className="muted" style={{ maxWidth: 520, marginTop: 10, fontSize: 16 }}>
              Whether you&apos;re a citizen reporting a bin, an operator clearing it, or an admin tracking the city — EcoWatch keeps everyone in sync.
            </p>
            <div className="role-list">
              <Link href="/report" className="role-link"><span className="role-bullet orange" />Citizen reporting &amp; updates <span className="arr">→</span></Link>
              <Link href="/operator" className="role-link"><span className="role-bullet green" />Hysacam operator map &amp; queue <span className="arr">→</span></Link>
              <Link href="/admin" className="role-link"><span className="role-bullet green" />City admin dashboard <span className="arr">→</span></Link>
            </div>
          </div>
          <div className="impact-card card">
            <h3 style={{ margin: "0 0 16px", fontSize: 18, fontWeight: 800 }}>This week&apos;s impact</h3>
            <div className="impact-rows">
              <div className="impact-row"><span className="muted">Reports resolved</span><strong className="impact-val">312</strong></div>
              <div className="impact-bar"><span style={{ width: "78%" }} /></div>
              <div className="impact-row"><span className="muted">Avg. response time</span><strong className="impact-val green">4.2 hrs</strong></div>
              <div className="impact-bar"><span style={{ width: "64%", background: "linear-gradient(90deg,#f6b25a,#f39a2d)" }} /></div>
              <div className="impact-row"><span className="muted">Citizen satisfaction</span><strong className="impact-val">92%</strong></div>
              <div className="impact-bar"><span style={{ width: "92%" }} /></div>
            </div>
            <div className="impact-note">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f8f4e" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
              <p className="muted" style={{ margin: 0, fontSize: 13 }}>Resolution time down <strong style={{ color: "#1a7a42" }}>22%</strong> compared to last month.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
