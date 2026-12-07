"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { notifications as seed } from "@/lib/data";

type Kind = "all" | "urgent" | "reply" | "resolved";

export default function NotificationsPage() {
  const [items, setItems] = useState(seed);
  const [filter, setFilter] = useState<Kind>("all");

  const visible = useMemo(() => items.filter((n) => (filter === "all" ? true : n.kind === filter)), [items, filter]);
  const unreadCount = items.filter((n) => n.unread).length;

  function markAllRead() {
    setItems((prev) => prev.map((n) => ({ ...n, unread: false })));
  }
  function markRead(id: string) {
    setItems((prev) => prev.map((n) => (n.id === id ? { ...n, unread: false } : n)));
  }

  const iconFor = (kind: string) => {
    if (kind === "urgent") return { bg: "#fdeae8", color: "#d45448", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M10.3 4.5l-7.4 12.8A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7l-7.4-12.8a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg> };
    if (kind === "reply") return { bg: "#fff4e3", color: "#d67d00", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> };
    if (kind === "resolved") return { bg: "#e7f5ec", color: "#1a7a42", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20 6 9 17l-5-5"/></svg> };
    return { bg: "#eef4ff", color: "#3f6fb6", icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 8v5l3 2"/><circle cx="12" cy="12" r="9"/></svg> };
  };

  return (
    <div className="container" style={{ paddingBottom: 30 }}>
      <div className="page-hero">
        <p className="eyebrow plain" style={{ marginBottom: 8 }}>Operator inbox</p>
        <h1>Notifications</h1>
        <p>Urgent reports, citizen replies, and cleanup confirmations in one place.</p>
      </div>

      <div className="toolbar card">
        <div className="filters">
          {(["all", "urgent", "reply", "resolved"] as Kind[]).map((f) => (
            <button key={f} className={`filter-btn ${filter === f ? "active" : ""}`} onClick={() => setFilter(f)}>
              {f === "all" ? `All (${items.length})` : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
        <button className="btn btn-outline btn-sm" onClick={markAllRead} disabled={unreadCount === 0}>
          Mark all read {unreadCount > 0 ? `(${unreadCount})` : ""}
        </button>
      </div>

      <div className="noti-list">
        {visible.map((n) => {
          const m = iconFor(n.kind);
          return (
            <div key={n.id} className={`card noti ${n.unread ? "unread" : ""}`} onClick={() => markRead(n.id)}>
              <div className="noti-icon" style={{ background: m.bg, color: m.color }}>{m.icon}</div>
              <div className="noti-body">
                <div className="noti-top">
                  <h2 className="noti-title">{n.title}</h2>
                  <span className="noti-time">{n.time}</span>
                </div>
                <p className="noti-text">{n.body}</p>
                <div className="noti-actions">
                  <Link href={`/reports/${n.reportId}`} className="noti-link" onClick={(e) => e.stopPropagation()}>View report</Link>
                  {n.kind === "urgent" && <Link href="/operator" className="noti-link orange" onClick={(e) => e.stopPropagation()}>Open on map</Link>}
                  {n.unread && <span className="unread-dot" aria-label="Unread" />}
                </div>
              </div>
            </div>
          );
        })}
        {visible.length === 0 && (
          <div className="card" style={{ padding: 28, textAlign: "center" }}>
            <p className="muted" style={{ margin: 0 }}>No notifications in this filter.</p>
          </div>
        )}
      </div>

      <style jsx>{`
        .toolbar { padding: 14px 16px; display: flex; justify-content: space-between; gap: 14px; align-items: center; flex-wrap: wrap; margin-bottom: 18px; }
        .filters { display: flex; gap: 8px; flex-wrap: wrap; }
        .filter-btn { padding: 9px 14px; border-radius: 10px; border: 1px solid #d4e3da; background: #fff; font: inherit; font-size: 13px; font-weight: 700; color: #557062; cursor: pointer; }
        .filter-btn.active { background: #1f8f4e; color: #fff; border-color: #1f8f4e; }
        .noti-list { display: flex; flex-direction: column; gap: 14px; }
        .noti { padding: 18px; display: flex; gap: 16px; align-items: flex-start; cursor: pointer; }
        .noti.unread { border-color: #bfdccc; background: linear-gradient(180deg, #fbfffd, #ffffff); }
        .noti-icon { width: 46px; height: 46px; border-radius: 14px; display: flex; align-items: center; justify-content: center; flex: 0 0 46px; }
        .noti-body { flex: 1; min-width: 0; }
        .noti-top { display: flex; justify-content: space-between; gap: 12px; align-items: flex-start; }
        .noti-title { margin: 0; font-size: 17px; font-weight: 800; color: #173a2a; font-family: var(--font-display), sans-serif; }
        .noti-time { font-size: 12px; color: #7a8b83; font-weight: 700; white-space: nowrap; margin-top: 4px; }
        .noti-text { margin: 6px 0 0; font-size: 14px; color: #556a60; line-height: 1.7; }
        .noti-actions { margin-top: 12px; display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
        .noti-link { font-size: 13px; font-weight: 800; color: #1f8f4e; text-decoration: none; }
        .noti-link:hover { text-decoration: underline; }
        .noti-link.orange { color: #d67d00; }
        .unread-dot { width: 9px; height: 9px; background: #f39a2d; border-radius: 50%; margin-left: auto; box-shadow: 0 0 0 4px rgba(243,154,45,0.12); }
        @media (max-width: 640px) { .noti { padding: 16px; } .noti-top { flex-direction: column; gap: 4px; } }
      `}</style>
    </div>
  );
}
