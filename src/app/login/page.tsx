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
    const raw = localStorage.getItem("ecowatch_session");
    const s = raw ? (JSON.parse(raw) as { userType: string }) : null;
    router.push(s?.userType === "admin" ? "/admin" : s?.userType === "operator" ? "/operator" : "/report");
  }

  const inputCls = "w-full rounded-xl border border-[#ccddd3] bg-[#fbfefd] px-3.5 py-3 text-[15px] text-[#163024] outline-none transition focus:border-[#7fc6a0] focus:ring-4 focus:ring-[#1f8f4e]/[0.08]";
  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] py-8 sm:w-[min(1180px,calc(100%-48px))] sm:py-10">
      <div className="grid items-stretch gap-7 lg:grid-cols-[1.05fr_minmax(0,520px)]">
        <div className="flex flex-col justify-center rounded-2xl border border-[#dbe9e1] bg-gradient-to-b from-[#f3faf6] to-white p-7 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-9">
          <p className="m-0 mb-3 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Welcome back</p>
          <h1 className="m-0 mb-3 text-[clamp(30px,4vw,46px)] font-[800] leading-[1.1] tracking-[-0.03em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">
            Log in to <span className="text-[#1f8f4e]">Eco</span><span className="text-[#e08a10]">Watch</span>
          </h1>
          <p className="m-0 mb-6 max-w-[440px] text-[16px] leading-[1.75] text-[#5f7268]">
            Report waste, track cleanups, and keep your community clean. Your session is saved on this device so you can pick up where you left off.
          </p>
          <div className="mt-2 flex flex-col gap-3.5">
            {[
              { dot: "bg-[#2fb86a] shadow-[0_0_0_4px_rgba(47,184,106,0.12)]", text: "Secure local sign-in on this device" },
              { dot: "bg-[#f39a2d] shadow-[0_0_0_4px_rgba(243,154,45,0.12)]", text: "Role-based access for citizens, operators & admins" },
              { dot: "bg-[#2fb86a] shadow-[0_0_0_4px_rgba(47,184,106,0.12)]", text: "Fast access to your reports and updates" },
            ].map((p) => (
              <div key={p.text} className="flex items-center gap-3 text-sm font-semibold text-[#3f5a4d]">
                <span className={`h-2.5 w-2.5 flex-none rounded-full ${p.dot}`} />
                {p.text}
              </div>
            ))}
          </div>
        </div>

        <form className="self-center rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-8" onSubmit={onSubmit}>
          <div className="mb-6">
            <h2 className="m-0 mb-1.5 text-[28px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">Sign in</h2>
            <p className="m-0 text-[15px] text-[#5f7268]">Use the email and password you registered with.</p>
          </div>

          {error && <div className="mb-4 rounded-xl border border-[#f4cfc9] bg-[#fdeae8] px-3.5 py-3 text-sm font-semibold text-[#b84a3d]" role="alert">{error}</div>}

          <div className="mb-4">
            <label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="email">Email address</label>
            <input id="email" className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required />
          </div>
          <div className="mb-4">
            <label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="password">Password</label>
            <input id="password" className={inputCls} type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" required />
          </div>

          <button type="submit" className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[#f39a2d] px-5 py-3.5 text-[16px] font-bold text-white shadow-[0_8px_18px_rgba(243,154,45,0.28)] transition hover:brightness-95 disabled:opacity-70" disabled={loading}>
            {loading ? "Signing in..." : "Log in"}
          </button>

          <p className="mt-5 mb-0 text-center text-sm text-[#5f7268]">
            Don&apos;t have an account? <Link href="/signup" className="font-extrabold text-[#1a7a42] hover:text-[#d67d00] hover:underline">Create one</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
