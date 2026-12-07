const steps = [
  { num: "01", title: "Snap & report", desc: "Take a photo of the waste issue. Our AI classifies it and tags the location automatically.", tone: "orange", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg> },
  { num: "02", title: "Crew dispatched", desc: "Hysacam operators receive the alert, see it on the map, and dispatch the nearest crew.", tone: "green", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg> },
  { num: "03", title: "Tracked to resolved", desc: "Follow the cleanup in real time and get notified when your neighborhood is clean again.", tone: "green", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg> },
];

export function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <div className="section-head reveal">
          <p className="eyebrow plain">How it works</p>
          <h2 className="section-title big">From report to clean street in 3 steps</h2>
        </div>
        <div className="steps">
          {steps.map((s, i) => (
            <div className={`step card hover-lift reveal reveal-delay-${i + 2}`} key={s.num}>
              <div className={`step-icon ${s.tone}`}>{s.icon}</div>
              <p className="step-num">{s.num}</p>
              <h3>{s.title}</h3>
              <p className="muted">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
