import Link from "next/link";

export function RoleSection() {
  return (
    <section className="section soft">
      <div className="container impact">
        <div className="reveal">
          <p className="eyebrow plain">Built for every role</p>
          <h2 className="section-title big">One platform, three powerful views</h2>
          <p className="muted" style={{ maxWidth: 520, marginTop: 10, fontSize: 16 }}>
            Whether you&apos;re a citizen reporting a bin, an operator clearing it, or an admin tracking the city — EcoWatch keeps everyone in sync.
          </p>
          <div className="role-list">
            <Link href="/report" className="role-link hover-lift"><span className="role-bullet orange" />Citizen reporting &amp; updates <span className="arr">→</span></Link>
            <Link href="/operator" className="role-link hover-lift"><span className="role-bullet green" />Hysacam operator map &amp; queue <span className="arr">→</span></Link>
            <Link href="/admin" className="role-link hover-lift"><span className="role-bullet green" />City admin dashboard <span className="arr">→</span></Link>
          </div>
        </div>
        <div className="impact-card card reveal reveal-delay-2 hover-lift">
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
  );
}
