import Link from "next/link";
import { reports, statusTone } from "@/lib/data";

export function HomeHero() {
  const recent = reports.slice(0, 4);
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow reveal"><span className="eyebrow-dot pulse-glow" />Smart Waste Management for Cameroon</p>
          <h1 className="reveal reveal-delay-1">Clean streets start with a <span className="hl-green">quick</span> <span className="hl-orange">report.</span></h1>
          <p className="hero-lead reveal reveal-delay-2">
            EcoWatch connects citizens, Hysacam operators, and city administrators so waste issues are reported,
            tracked, and resolved faster — building cleaner, healthier neighborhoods.
          </p>
          <div className="hero-actions reveal reveal-delay-3">
            <Link href="/report" className="btn btn-primary">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 5v14M5 12h14"/></svg>
              Report Waste Now
            </Link>
            <Link href="/signup" className="btn btn-outline">Create Account</Link>
          </div>
          <div className="hero-trust reveal reveal-delay-4">
            <div className="trust-item"><strong>48k+</strong><span>Citizens</span></div>
            <div className="trust-item"><strong>12</strong><span>Cities</span></div>
            <div className="trust-item"><strong>4.2h</strong><span>Avg. resolution</span></div>
          </div>
        </div>

        <div className="hero-panel card reveal reveal-delay-2 float-soft">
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
              <g transform="translate(170,120)"><path d="M16 0C9 0 3 6 3 13c0 10 13 23 13 23s13-13 13-23C29 6 23 0 16 0z" fill="#f39a2d"/><circle cx="16" cy="13" r="5" fill="#fff"/></g>
              <g transform="translate(340,90)"><path d="M16 0C9 0 3 6 3 13c0 10 13 23 13 23s13-13 13-23C29 6 23 0 16 0z" fill="#1f8f4e"/><circle cx="16" cy="13" r="5" fill="#fff"/></g>
              <g transform="translate(110,200)"><path d="M14 0C8 0 3 5 3 11c0 8 11 19 11 19s11-11 11-19C25 5 20 0 14 0z" fill="#1f8f4e"/><circle cx="14" cy="11" r="4.5" fill="#fff"/></g>
              <g transform="translate(400,190)"><path d="M14 0C8 0 3 5 3 11c0 8 11 19 11 19s11-11 11-19C25 5 20 0 14 0z" fill="#dc5a4a"/><circle cx="14" cy="11" r="4.5" fill="#fff"/></g>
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
  );
}
