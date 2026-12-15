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

  const inputCls = "w-full rounded-xl border border-[#ccddd3] bg-[#fbfefd] px-3.5 py-3 text-[15px] text-[#163024] outline-none transition focus:border-[#7fc6a0] focus:ring-4 focus:ring-[#1f8f4e]/[0.08]";
  const labelCls = "mb-1.5 block text-[13px] font-bold text-[#355243]";

  if (submitted) {
    return (
      <div className="mx-auto w-[min(1180px,calc(100%-32px))] py-10 sm:w-[min(1180px,calc(100%-48px))]">
        <div className="mx-auto max-w-[680px] rounded-2xl border border-[#dbe9e1] bg-white px-7 py-10 text-center shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
          <div className="mx-auto mb-4 flex h-[72px] w-[72px] items-center justify-center rounded-[20px] bg-[#e8f6ee] text-[#1f8f4e]">
            <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
          </div>
          <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.06em] text-[#1a7a42]">Report received</p>
          <h1 className="m-0 mb-3 text-[32px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">Thank you for reporting</h1>
          <p className="mx-auto mb-6 max-w-[480px] leading-7 text-[#5f7268]">Your report was submitted, classified by AI, and sent to the nearest Hysacam operations team.</p>
          <div className="mx-auto grid max-w-[420px] gap-3 rounded-2xl border border-[#e6eeea] bg-[#f8fcfa] p-4 text-left">
            <div className="flex justify-between gap-4 border-b border-dashed border-[#dde8e2] pb-2 text-sm"><span className="text-[#5f7268]">Reference</span><strong className="text-[#173a2a]">{refId}</strong></div>
            <div className="flex justify-between gap-4 border-b border-dashed border-[#dde8e2] pb-2 text-sm"><span className="text-[#5f7268]">Category (AI)</span><strong className="text-[#173a2a]">{category} · {confidence}%</strong></div>
            <div className="flex justify-between gap-4 border-b border-dashed border-[#dde8e2] pb-2 text-sm"><span className="text-[#5f7268]">Location</span><strong className="text-right text-[#173a2a]">{location}</strong></div>
            <div className="flex justify-between gap-4 text-sm"><span className="text-[#5f7268]">Status</span><span className="inline-flex rounded-full bg-[#fff1dc] px-3 py-1 text-xs font-bold text-[#c96f00]">Pending dispatch</span></div>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/updates" className="inline-flex items-center rounded-xl bg-[#1f8f4e] px-5 py-3 text-[15px] font-bold text-white shadow-[0_6px_14px_rgba(31,143,78,0.22)]">View my updates</Link>
            <button className="inline-flex items-center rounded-xl border border-[#b9d9c7] bg-white px-5 py-3 text-[15px] font-bold text-[#1a7a42]" onClick={() => { setSubmitted(false); setDescription(""); setPhotoName(null); }}>Report another issue</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8 sm:w-[min(1180px,calc(100%-48px))]">
      <div className="py-7 pb-2">
        <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Citizen report</p>
        <h1 className="m-0 mb-1.5 text-[clamp(26px,4vw,38px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Report a waste issue</h1>
        <p className="m-0 max-w-[720px] text-[16px] leading-7 text-[#5f7268]">Snap a photo, confirm the location, and our team will handle the rest.</p>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,720px)_minmax(0,360px)]">
        <form className="rounded-2xl border border-[#dbe9e1] bg-white p-5 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-7" onSubmit={onSubmit}>
          <div className="mb-4">
            <label className={labelCls}>Photo of the issue</label>
            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-[#b9d9c7] bg-[#f6fbf8] p-5 transition hover:border-[#8fc7a8] hover:bg-[#f0f8f4]">
              <input type="file" accept="image/*" className="sr-only" onChange={(e) => setPhotoName(e.target.files?.[0]?.name || null)} />
              <div className="flex h-14 w-14 flex-none items-center justify-center rounded-2xl bg-[#e7f5ec] text-[#1f8f4e]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
              </div>
              <div>
                <p className="m-0 text-[15px] font-bold text-[#1e3a2d]">{photoName ? photoName : "Click to upload or take a photo"}</p>
                <p className="m-0 mt-1 text-[13px] text-[#5f7268]">PNG or JPG, up to 10 MB. A clear photo helps the AI classify faster.</p>
              </div>
            </label>
            <div className="mt-3 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#eaf6ef] px-2.5 py-1.5 text-[12px] font-bold text-[#1a7a42]">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 2v4M12 18v4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M2 12h4M18 12h4"/></svg>
                AI classification
              </span>
              <span className="text-[13px] text-[#5f7268]">Suggested: <strong className="text-[#173a2a]">{category}</strong> ({confidence}% confidence)</span>
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} htmlFor="category">Waste category</label>
            <div className="flex flex-wrap gap-2.5" id="category">
              {categories.map((c) => (
                <button type="button" key={c} className={`rounded-xl border px-4 py-2.5 text-sm font-bold transition ${category === c ? "border-[#1f8f4e] bg-[#1f8f4e] text-white shadow-[0_4px_10px_rgba(31,143,78,0.18)]" : "border-[#ccddd3] bg-white text-[#446153] hover:border-[#9fcbaf] hover:bg-[#f7fcf9]"}`} onClick={() => setCategory(c)}>{c}</button>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} htmlFor="location">Location</label>
            <div className="flex flex-col gap-2.5 sm:flex-row">
              <input id="location" className={inputCls} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Marché Central, Akwa" />
              <button type="button" className="inline-flex items-center justify-center gap-2 self-start rounded-xl border border-[#b9d9c7] bg-white px-4 py-3 text-sm font-bold text-[#1a7a42] whitespace-nowrap hover:bg-[#f7fcf9]" onClick={() => setLocation("Current location (GPS): 4.0511° N, 9.7679° E")}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2"/></svg>
                Use GPS
              </button>
            </div>
          </div>

          <div className="mb-4">
            <label className={labelCls} htmlFor="desc">Description <span className="font-semibold text-[#7a8b83]">(optional)</span></label>
            <textarea id="desc" className={`${inputCls} min-h-[110px] resize-y`} placeholder="Add any helpful details (size, smell, blocked road, etc.)" value={description} onChange={(e) => setDescription(e.target.value)} />
          </div>

          <button type="submit" className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f39a2d] px-5 py-3.5 text-[16px] font-bold text-white shadow-[0_8px_18px_rgba(243,154,45,0.28)] transition hover:brightness-95">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m22 2-7 20-4-9-9-4Z"/></svg>
            Submit report
          </button>
        </form>

        <div className="flex flex-col gap-4 lg:order-none order-first">
          <div className="rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <h3 className="m-0 mb-4 text-lg font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">What happens next</h3>
            <ul className="m-0 flex list-none flex-col gap-3.5 p-0">
              {["Your report is classified and geo-tagged automatically.", "A Hysacam operator dispatches the nearest crew.", "You get updates as the report moves to resolved."].map((t, i) => (
                <li key={i} className="flex items-start gap-3 text-sm leading-6 text-[#4f665b]">
                  <span className="mt-0.5 inline-flex h-6 w-6 flex-none items-center justify-center rounded-lg bg-[#e7f5ec] text-[12px] font-extrabold text-[#1a7a42]">{i + 1}</span>
                  <span><strong className="text-[#223d31]">{t.split(" ").slice(0, 2).join(" ")}</strong> {t.split(" ").slice(2).join(" ")}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-[#f2e3c9] bg-[#fffbf4] p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
            <div className="flex gap-3">
              <div className="flex h-[34px] w-[34px] flex-none items-center justify-center rounded-lg bg-[#fff1dc] text-[#e08a10]">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 9v4"/><path d="M12 17h.01"/><path d="M10.3 4.5l-7.4 12.8A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7l-7.4-12.8a2 2 0 0 0-3.4 0z"/></svg>
              </div>
              <div>
                <p className="m-0 mb-1 text-sm font-extrabold text-[#163024]">For emergencies</p>
                <p className="m-0 text-[13px] leading-6 text-[#5f7268]">If waste is blocking a road or causing a health hazard, mark it clearly in the description so crews can prioritize it.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
