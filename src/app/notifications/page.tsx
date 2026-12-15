"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { notifications as seed } from "@/lib/data";

type Kind = "all" | "urgent" | "reply" | "resolved";

function NotifIcon({ kind }: { kind: string }) {
  const base = "flex h-11 w-11 flex-none items-center justify-center rounded-xl";
  if (kind === "urgent") return <div className={`${base} bg-[#fdeae8] text-[#d45448]`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10.3 4.5l-7.4 12.8A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7l-7.4-12.8a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg></div>;
  if (kind === "reply") return <div className={`${base} bg-[#fff4e3] text-[#d67d00]`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></div>;
  if (kind === "resolved") return <div className={`${base} bg-[#e8f6ee] text-[#1f8f4e]`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg></div>;
  return <div className={`${base} bg-[#eef6f1] text-[#1f8f4e]`}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="8"/></svg></div>;
}

export default function NotificationsPage() {
  const [items, setItems] = useState(seed);
  const [filter, setFilter] = useState<Kind>("all");
  const visible = useMemo(() => items.filter((n) => (filter === "all" ? true : n.kind === filter)), [items, filter]);
  const unreadCount = items.filter((n) => n.unread).length;
  function markAllRead() { setItems((prev) => prev.map((n) => ({ ...n, unread: false }))); }
  function markRead(id: string) { setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n))); }

  const tabs: { key: Kind; label: string }[] = [{ key: "all", label: "All" }, { key: "urgent", label: "Urgent" }, { key: "reply", label: "Replies" }, { key: "resolved", label: "Resolved" }];

  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] pb-8 sm:w-[min(1180px,calc(100%-48px))]">
      <div className="flex flex-wrap items-start justify-between gap-5 py-7 pb-2">
        <div>
          <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Inbox</p>
          <h1 className="m-0 mb-1.5 text-[clamp(26px,4vw,38px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">Notifications</h1>
          <p className="m-0 max-w-[720px] text-[16px] leading-7 text-[#5f7268]">Stay on top of urgent reports, citizen replies, and crew updates.</p>
        </div>
        <div className="pt-2">
          <button className="inline-flex items-center gap-2 rounded-xl border border-[#b9d9c7] bg-white px-4 py-2.5 text-sm font-bold text-[#1a7a42] hover:bg-[#f7fcf9]" onClick={markAllRead}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg>
            Mark all as read
          </button>
        </div>
      </div>

      <div className="mt-2 mb-5 flex flex-wrap gap-2.5">
        {tabs.map((t) => (
          <button key={t.key} className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${filter === t.key ? "border-[#1f8f4e] bg-[#1f8f4e] text-white" : "border-[#d4e3da] bg-white text-[#557062] hover:bg-[#f7faf8]"}`} onClick={() => setFilter(t.key)}>
            {t.label}
            {t.key === "all" && unreadCount > 0 && <span className={`inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-extrabold ${filter === "all" ? "bg-white/25 text-white" : "bg-[#fff1dc] text-[#c96f00]"}`}>{unreadCount}</span>}
          </button>
        ))}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#dbe9e1] bg-white shadow-[0_6px_18px_rgba(22,48,36,0.04)]">
        {visible.length === 0 ? (
          <div className="p-8 text-center text-[#5f7268]">No notifications in this filter.</div>
        ) : visible.map((n) => (
          <Link href={`/reports/${n.reportId}`} key={n.id} className={`flex gap-4 border-b border-[#edf2ef] p-4 no-underline transition hover:bg-[#fafdfb] last:border-b-0 sm:p-5 ${n.unread ? "bg-[#fbfffc]" : "bg-white"}`} onClick={() => markRead(n.id)}>
            <NotifIcon kind={n.kind} />
            <div className="min-w-0 flex-1">
              <div className="mb-1.5 flex items-start justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {n.unread && <span className="mt-0.5 h-2 w-2 flex-none rounded-full bg-[#f39a2d]" aria-label="Unread" />}
                  <p className={`m-0 text-[15px] ${n.unread ? "font-extrabold text-[#173a2a]" : "font-bold text-[#264235]"}`}>{n.title}</p>
                </div>
                <span className="flex-none whitespace-nowrap pt-0.5 text-xs text-[#6a7f74]">{n.time}</span>
              </div>
              <p className="m-0 mb-3 text-sm leading-6 text-[#5a6f64]">{n.body}</p>
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex rounded-lg border border-[#e3ece7] bg-[#f7faf8] px-2.5 py-1.5 text-xs font-bold text-[#557062]">{n.kind === "urgent" ? "Urgent alert" : n.kind === "reply" ? "Citizen reply" : n.kind === "resolved" ? "Resolved" : "Update"}</span>
                <span className="text-[13px] font-bold text-[#1f8f4e]">Open report →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
