"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";
import type { UserType } from "@/lib/auth";

const userTypes: { value: UserType; label: string; desc: string }[] = [
  { value: "citizen", label: "Citizen", desc: "Report waste & track updates" },
  { value: "operator", label: "Hysacam Operator", desc: "Manage cleanups & dispatch crews" },
  { value: "admin", label: "Administrator", desc: "Monitor city-wide performance" },
];

export default function SignupPage() {
  const router = useRouter();
  const { session, ready, signup } = useAuth();
  const [form, setForm] = useState({
    fullName: "",
    address: "",
    phone: "",
    userType: "citizen" as UserType,
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ready && session) {
      router.replace(session.userType === "admin" ? "/admin" : session.userType === "operator" ? "/operator" : "/report");
    }
  }, [ready, session, router]);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((p) => ({ ...p, [key]: value }));
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = signup(form);
    if (!res.ok) {
      setError(res.error);
      setLoading(false);
      return;
    }
    router.push(form.userType === "admin" ? "/admin" : form.userType === "operator" ? "/operator" : "/report");
  }

  return (
    <div className="container auth-wrap">
      <div className="auth-grid">
        <div className="auth-side card">
          <p className="eyebrow plain" style={{ marginBottom: 10 }}>Join EcoWatch</p>
          <h1 className="auth-title">Create your <span className="hl-green">clean city</span> account</h1>
          <p className="muted" style={{ fontSize: 16, lineHeight: 1.75, margin: "0 0 24px", maxWidth: 460 }}>
            Sign up to report waste issues, follow cleanups, or manage sanitation operations. Your account is saved on this device for quick access next time.
          </p>
          <div className="role-preview">
            {userTypes.map((t) => (
              <div key={t.value} className={`role-preview-item ${form.userType === t.value ? "active" : ""}`}>
                <span className="role-preview-dot" />
                <div>
                  <p className="role-preview-name">{t.label}</p>
                  <p className="role-preview-desc">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form className="card auth-card" onSubmit={onSubmit}>
          <div className="auth-card-head">
            <h2>Create account</h2>
            <p className="muted">Fill in your details to get started.</p>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <div className="field">
            <label className="label" htmlFor="fullName">Full name</label>
            <input id="fullName" className="input" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="e.g. Amina Nfor" autoComplete="name" required />
          </div>

          <div className="field">
            <label className="label" htmlFor="address">Address</label>
            <input id="address" className="input" value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Neighborhood, city" autoComplete="street-address" required />
          </div>

          <div className="field-row">
            <div className="field">
              <label className="label" htmlFor="phone">Phone number</label>
              <input id="phone" className="input" type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+237 6XX XXX XXX" autoComplete="tel" required />
            </div>
            <div className="field">
              <label className="label" htmlFor="userType">User type</label>
              <select id="userType" className="select" value={form.userType} onChange={(e) => set("userType", e.target.value as UserType)}>
                {userTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
          </div>

          <div className="field">
            <label className="label" htmlFor="email">Email address</label>
            <input id="email" className="input" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" autoComplete="email" required />
          </div>

          <div className="field">
            <label className="label" htmlFor="password">Password</label>
            <input id="password" className="input" type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="At least 6 characters" autoComplete="new-password" minLength={6} required />
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>

          <p className="auth-alt">
            Already have an account? <Link href="/login" className="auth-link">Log in</Link>
          </p>
        </form>
      </div>

      <style jsx>{`
        .auth-wrap { padding: 34px 0 24px; }
        .auth-grid { display: grid; grid-template-columns: 1fr minmax(0, 560px); gap: 28px; align-items: start; }
        .auth-side { padding: 34px; background: linear-gradient(180deg, #f3faf6 0%, #ffffff 100%); position: sticky; top: 96px; }
        .auth-title { font-size: clamp(30px, 4vw, 44px); line-height: 1.1; margin: 0 0 14px; font-family: var(--font-display), var(--font-body), sans-serif; font-weight: 800; letter-spacing: -0.03em; color: #163024; }
        .hl-green { color: #1f8f4e; }
        .role-preview { display: flex; flex-direction: column; gap: 12px; margin-top: 8px; }
        .role-preview-item { display: flex; gap: 14px; align-items: flex-start; padding: 14px 16px; border-radius: 14px; border: 1px solid #dfeae4; background: #fff; transition: all .18s ease; }
        .role-preview-item.active { border-color: #f0c97a; background: #fffaf1; box-shadow: 0 8px 18px rgba(243,154,45,0.12); }
        .role-preview-dot { width: 10px; height: 10px; border-radius: 50%; background: #b9cec2; margin-top: 6px; flex: 0 0 10px; }
        .role-preview-item.active .role-preview-dot { background: #f39a2d; box-shadow: 0 0 0 4px rgba(243,154,45,0.14); }
        .role-preview-name { margin: 0; font-size: 14px; font-weight: 800; color: #1e3a2d; }
        .role-preview-desc { margin: 3px 0 0; font-size: 13px; color: #657a70; }
        .auth-card { padding: 30px; }
        .auth-card-head { margin-bottom: 22px; }
        .auth-card-head h2 { margin: 0 0 6px; font-size: 28px; font-weight: 800; font-family: var(--font-display), var(--font-body), sans-serif; color: #173a2a; }
        .auth-card-head p { margin: 0; font-size: 15px; }
        .form-error { background: #fdeae8; color: #b84a3d; border: 1px solid #f4cfc9; padding: 12px 14px; border-radius: 10px; font-size: 14px; font-weight: 600; margin-bottom: 16px; }
        .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .auth-submit { width: 100%; padding: 14px 20px; font-size: 16px; margin-top: 8px; }
        .auth-alt { margin: 18px 0 0; text-align: center; font-size: 14px; color: #5f7268; }
        .auth-link { color: #1a7a42; font-weight: 800; text-decoration: none; }
        .auth-link:hover { color: #d67d00; text-decoration: underline; }
        @media (max-width: 980px) { .auth-grid { grid-template-columns: 1fr; } .auth-side { position: static; padding: 28px; } }
        @media (max-width: 560px) { .auth-card { padding: 22px; } .field-row { grid-template-columns: 1fr; gap: 0; } }
      `}</style>
    </div>
  );
}
