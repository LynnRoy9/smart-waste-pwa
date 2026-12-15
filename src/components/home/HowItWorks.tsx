const steps = [
  { num: "01", title: "Snap & report", desc: "Take a photo of the waste issue. Our AI classifies it and tags the location automatically.", tone: "orange", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg> },
  { num: "02", title: "Crew dispatched", desc: "Hysacam operators receive the alert, see it on the map, and dispatch the nearest crew.", tone: "green", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 7h11v8H3z"/><path d="M14 10h4l3 3v2h-7v-5z"/><circle cx="8" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg> },
  { num: "03", title: "Tracked to resolved", desc: "Follow the cleanup in real time and get notified when your neighborhood is clean again.", tone: "green", icon: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg> },
];

export function HowItWorks() {
  return (
    <section className="py-10 sm:py-12">
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] sm:w-[min(1180px,calc(100%-48px))]">
        <div className="reveal mb-6">
          <p className="m-0 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">How it works</p>
          <h2 className="mt-2 mb-0 text-[clamp(26px,3.5vw,36px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Report. Dispatch. Resolve.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <article key={s.num} className={`reveal ${i === 0 ? "reveal-delay-1" : i === 1 ? "reveal-delay-2" : "reveal-delay-3"} rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(22,48,36,0.09)]`}>
              <div className={`mb-4 flex h-[54px] w-[54px] items-center justify-center rounded-2xl ${s.tone === "orange" ? "bg-[#fff1dc] text-[#e08a10]" : "bg-[#e7f5ec] text-[#1f8f4e]"}`}>
                {s.icon}
              </div>
              <p className="m-0 mb-2 text-[12px] font-extrabold tracking-[0.08em] text-[#8aa095]">{s.num}</p>
              <h3 className="m-0 mb-2 text-[20px] font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">{s.title}</h3>
              <p className="m-0 text-[15px] leading-7 text-[#5f7268]">{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
