"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/components/AuthProvider";

export default function LoginPage() {
  const router = useRouter();
  const { session, ready, login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ready && session) {
      router.replace(session.userType === "admin" ? "/admin" : session.userType === "operator" ? "/operator" : "/report");
    }
  }, [ready, session, router]);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const res = login(email, password);
    if (!res.ok) {
      setError(res.error);
      setLoading(false);
      return;
    }
    const stored = email.toLowerCase().trim();
    // read role from session after login via localStorage fallback
    const raw = localStorage.getItem("ecowatch_session");
    const s = raw ? JSON.parse(raw) as { userType: string } : null;
    router.push(s?.userType === "admin" ? "/admin" : s?.userType === "operator" ? "/operator" : "/report");
    void stored;
  }

  return (
    <div className="container auth-wrap">
      <div className="auth-grid">
        <div className="auth-side card">
          <p className="eyebrow plain" style={{ marginBottom: 10 }}>Welcome back</p>
          <h1 className="auth-title">Log in to <span className="hl-green">Eco</span><span className="hl-orange">Watch</span></h1>
          <p className="muted" style={{ fontSize: 16, lineHeight: 1.75, margin: "0 0 24px", maxWidth: 440 }}>
            Report waste, track cleanups, and keep your community clean. Your session is saved on this device so you can pick up where you left off.
          </p>
          <div className="auth-perks">
            <div className="perk"><span className="perk-dot" />Secure local sign-in on this device</div>
            <div className="perk"><span className="perk-dot orange" />Role-based access for citizens, operators &amp; admins</div>
            <div className="perk"><span className="perk-dot" />Fast access to your reports and updates</div>
          </div>
        </div>

        <form className="card auth-card" onSubmit={onSubmit}>
          <div className="auth-card-head">
            <h2>Sign in</h2>
            <p className="muted">Use the email and password you registered with.</p>
          </div>

          {error && <div className="form-error" role="alert">{error}</div>}

          <div className="field">
            <label className="label" htmlFor="email">Email address</label>
            <input id="email" className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
          </div>
          <div className="field">
            <label className="label" htmlFor="password">Password</label>
            <input id="password" className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required />
          </div>

          <button type="submit" className="btn btn-primary auth-submit" disabled={loading}>
            {loading ? "Signing in..." : "Log in"}
          </button>

          <p className="auth-alt">
            Don&apos;t have an account? <Link href="/signup" className="auth-link">Create one</Link>
          </p>
        </form>
      </div>

      <style jsx>{`
        .auth-wrap { padding: 34px 0 24px; }
        .auth-grid { display: grid; grid-template-columns: 1.05fr minmax(0, 520px); gap: 28px; align-items: stretch; }
        .auth-side { padding: 34px; background: linear-gradient(180deg, #f3faf6 0%, #ffffff 100%); display: flex; flex-direction: column; justify-content: center; }
        .auth-title { font-size: clamp(30px, 4vw, 46px); line-height: 1.1; margin: 0 0 14px; font-family: var(--font-display), var(--font-body), sans-serif; font-weight: 800; letter-spacing: -0.03em; color: #163024; }
        .hl-green { color: #1f8f4e; }
        .hl-orange { color: #e08a10; }
        .auth-perks { display: flex; flex-direction: column; gap: 14px; margin-top: 8px; }
        .perk { display: flex; align-items: center; gap: 12px; font-size: 14px; font-weight: 600; color: #3f5a4d; }
        .perk-dot { width: 10px; height: 10px; border-radius: 50%; background: #2fb86a; box-shadow: 0 0 0 4px rgba(47,184,106,0.12); flex: 0 0 10px; }
        .perk-dot.orange { background: #f39a2d; box-shadow: 0 0 0 4px rgba(243,154,45,0.12); }
        .auth-card { padding: 30px; align-self: center; }
        .auth-card-head { margin-bottom: 22px; }
        .auth-card-head h2 { margin: 0 0 6px; font-size: 28px; font-weight: 800; font-family: var(--font-display), var(--font-body), sans-serif; color: #173a2a; }
        .auth-card-head p { margin: 0; font-size: 15px; }
        .form-error { background: #fdeae8; color: #b84a3d; border: 1px solid #f4cfc9; padding: 12px 14px; border-radius: 10px; font-size: 14px; font-weight: 600; margin-bottom: 16px; }
        .auth-submit { width: 100%; padding: 14px 20px; font-size: 16px; margin-top: 8px; }
        .auth-alt { margin: 18px 0 0; text-align: center; font-size: 14px; color: #5f7268; }
        .auth-link { color: #1a7a42; font-weight: 800; text-decoration: none; }
        .auth-link:hover { color: #d67d00; text-decoration: underline; }
        @media (max-width: 980px) { .auth-grid { grid-template-columns: 1fr; } .auth-side { padding: 28px; } }
        @media (max-width: 560px) { .auth-card { padding: 22px; } }
      `}</style>
    </div>
  );
}
