import { cities, reports } from "@/lib/data";

export default function AdminPage() {
  const totalCitizens = cities.reduce((a, c) => a + c.citizens, 0);
  const open = reports.filter((r) => r.status !== "Resolved").length;
  const resolvedPct = Math.round((reports.filter((r) => r.status === "Resolved").length / reports.length) * 100);

  return (
    <div className="container" style={{ paddingBottom: 30 }}>
      <div className="page-hero admin-hero">
        <div>
          <p className="eyebrow plain" style={{ marginBottom: 8 }}>Administration</p>
          <h1>Municipal waste command</h1>
          <p>Monitor city coverage, citizen reports, and cleanup performance at a glance.</p>
        </div>
        <button className="btn btn-green">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>
          Export city report
        </button>
      </div>

      <div className="stat-grid">
        <div className="card stat-card">
          <div className="stat-label"><span className="icon-dot green"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 21h18"/><path d="M5 21V7l8-4 6 3v15"/></svg></span>Cities monitored</div>
          <div className="stat-value">{cities.length}</div>
          <div className="stat-delta up">+2 this quarter</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label"><span className="icon-dot green"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></span>Registered citizens</div>
          <div className="stat-value">{totalCitizens.toLocaleString()}</div>
          <div className="stat-delta up">+14.2% this month</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label"><span className="icon-dot orange"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10.3 4.5l-7.4 12.8A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7l-7.4-12.8a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></span>Open complaints</div>
          <div className="stat-value">{open + 210}</div>
          <div className="stat-delta warn">18 urgent</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label"><span className="icon-dot green"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-5"/></svg></span>Avg. resolution time</div>
          <div className="stat-value">4.2h</div>
          <div className="stat-delta down">-22% faster</div>
        </div>
      </div>

      <div className="admin-grid">
        <div className="card table-card">
          <div className="card-head">
            <div>
              <h2 className="section-title">Cities &amp; users overview</h2>
              <p className="muted" style={{ margin: 0, fontSize: 14 }}>Active coverage and resolution rates by city.</p>
            </div>
            <span className="pill pill-gray">Top 5 cities</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>City</th>
                  <th>Citizens</th>
                  <th>Open reports</th>
                  <th>Crews</th>
                  <th>Resolved</th>
                </tr>
              </thead>
              <tbody>
                {cities.map((c) => (
                  <tr key={c.city}>
                    <td>
                      <div className="city-cell">
                        <span className="city-dot" />
                        <span style={{ fontWeight: 700, color: "#173a2a" }}>{c.city}</span>
                      </div>
                    </td>
                    <td>{c.citizens.toLocaleString()}</td>
                    <td><span className="open-pill">{c.open}</span></td>
                    <td>{c.crews}</td>
                    <td style={{ minWidth: 160 }}>
                      <div className="resolved-cell">
                        <div className="progress" style={{ flex: 1 }}><span style={{ width: `${c.resolved}%` }} /></div>
                        <span className="resolved-val">{c.resolved}%</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="side-col">
          <div className="card side-card">
            <h2 className="section-title" style={{ marginBottom: 14 }}>Resolution snapshot</h2>
            <div className="donut-wrap">
              <svg viewBox="0 0 120 120" className="donut">
                <circle cx="60" cy="60" r="48" fill="none" stroke="#edf2ef" strokeWidth="14" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#1f8f4e" strokeWidth="14" strokeDasharray={`${resolvedPct * 3.02} ${302 - resolvedPct * 3.02}`} strokeLinecap="round" transform="rotate(-90 60 60)" />
                <circle cx="60" cy="60" r="48" fill="none" stroke="#f39a2d" strokeWidth="14" strokeDasharray={`${(100 - resolvedPct) * 3.02 * 0.6} 302`} strokeDashoffset={`${-resolvedPct * 3.02}`} strokeLinecap="round" transform="rotate(-90 60 60)" />
              </svg>
              <div className="donut-center">
                <strong>{resolvedPct}%</strong>
                <span>resolved</span>
              </div>
            </div>
            <div className="legend">
              <div className="legend-row"><span className="swatch g" />Resolved <strong>{resolvedPct}%</strong></div>
              <div className="legend-row"><span className="swatch o" />In progress <strong>{100 - resolvedPct - 10}%</strong></div>
              <div className="legend-row"><span className="swatch gr" />Pending <strong>10%</strong></div>
            </div>
          </div>

          <div className="card side-card">
            <h2 className="section-title" style={{ marginBottom: 12 }}>Recent activity</h2>
            <ul className="activity">
              <li><span className="a-dot g" /><span><strong>EW-4079</strong> marked resolved by Crew #3 <em>1h ago</em></span></li>
              <li><span className="a-dot o" /><span><strong>EW-4092</strong> dispatched to Crew #14 <em>8m ago</em></span></li>
              <li><span className="a-dot r" /><span><strong>EW-4091</strong> new urgent report in Bonanjo <em>25m ago</em></span></li>
              <li><span className="a-dot g" /><span><strong>Yaoundé</strong> weekly target reached <em>Today</em></span></li>
            </ul>
          </div>
        </div>
      </div>

      <style>{`
        .admin-hero { display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; flex-wrap: wrap; }
        .admin-grid { display: grid; grid-template-columns: minmax(0, 1.8fr) minmax(0, 1fr); gap: 20px; margin-top: 20px; align-items: start; }
        .table-card { padding: 20px; }
        .card-head { display: flex; justify-content: space-between; gap: 16px; align-items: flex-start; margin-bottom: 10px; flex-wrap: wrap; }
        .city-cell { display: flex; align-items: center; gap: 10px; }
        .city-dot { width: 10px; height: 10px; border-radius: 50%; background: #2fb86a; box-shadow: 0 0 0 4px rgba(47,184,106,0.12); }
        .open-pill { display: inline-flex; align-items: center; justify-content: center; min-width: 34px; padding: 4px 10px; background: #fff4e3; color: #c96f00; border-radius: 999px; font-size: 12px; font-weight: 800; }
        .resolved-cell { display: flex; align-items: center; gap: 12px; }
        .resolved-val { font-size: 13px; font-weight: 800; color: #1a7a42; min-width: 44px; }
        .side-col { display: flex; flex-direction: column; gap: 20px; }
        .side-card { padding: 22px; }
        .donut-wrap { position: relative; width: 180px; height: 180px; margin: 6px auto 18px; }
        .donut { width: 100%; height: 100%; }
        .donut-center { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; }
        .donut-center strong { font-size: 30px; font-weight: 800; color: #173a2a; font-family: var(--font-display), sans-serif; line-height: 1; }
        .donut-center span { font-size: 13px; color: #6a7f74; font-weight: 600; margin-top: 4px; }
        .legend { display: flex; flex-direction: column; gap: 10px; }
        .legend-row { display: flex; align-items: center; gap: 10px; font-size: 14px; color: #4f665b; }
        .legend-row strong { margin-left: auto; color: #173a2a; }
        .swatch { width: 10px; height: 10px; border-radius: 3px; }
        .swatch.g { background: #1f8f4e; } .swatch.o { background: #f39a2d; } .swatch.gr { background: #d7e2dc; }
        .activity { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 14px; }
        .activity li { display: flex; gap: 12px; align-items: flex-start; font-size: 14px; color: #4f665b; line-height: 1.6; }
        .activity strong { color: #1e3a2d; }
        .activity em { color: #7a8b83; font-style: normal; font-size: 12px; margin-left: 4px; }
        .a-dot { width: 10px; height: 10px; border-radius: 50%; flex: 0 0 10px; margin-top: 6px; }
        .a-dot.g { background: #2fb86a; } .a-dot.o { background: #f39a2d; } .a-dot.r { background: #dc5a4a; }
        @media (max-width: 1100px) { .admin-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  );
}
