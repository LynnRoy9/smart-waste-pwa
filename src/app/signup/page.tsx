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
  const [form, setForm] = useState({ fullName: "", address: "", phone: "", userType: "citizen" as UserType, email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (ready && session) router.replace(session.userType === "admin" ? "/admin" : session.userType === "operator" ? "/operator" : "/report");
  }, [ready, session, router]);

  function set<K extends keyof typeof form>(key: K, value: (typeof form)[K]) { setForm((p) => ({ ...p, [key]: value })); }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(""); setLoading(true);
    const res = signup(form);
    if (!res.ok) { setError(res.error); setLoading(false); return; }
    router.push(form.userType === "admin" ? "/admin" : form.userType === "operator" ? "/operator" : "/report");
  }

  const inputCls = "w-full rounded-xl border border-[#ccddd3] bg-[#fbfefd] px-3.5 py-3 text-[15px] text-[#163024] outline-none transition focus:border-[#7fc6a0] focus:ring-4 focus:ring-[#1f8f4e]/[0.08]";
  return (
    <div className="mx-auto w-[min(1180px,calc(100%-32px))] py-8 sm:w-[min(1180px,calc(100%-48px))] sm:py-10">
      <div className="grid items-start gap-7 lg:grid-cols-[1fr_minmax(0,560px)]">
        <div className="rounded-2xl border border-[#dbe9e1] bg-gradient-to-b from-[#f3faf6] to-white p-7 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-9 lg:sticky lg:top-24">
          <p className="m-0 mb-3 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Join EcoWatch</p>
          <h1 className="m-0 mb-3 text-[clamp(30px,4vw,44px)] font-[800] leading-[1.1] tracking-[-0.03em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">
            Create your <span className="text-[#1f8f4e]">clean city</span> account
          </h1>
          <p className="m-0 mb-6 max-w-[460px] text-[16px] leading-[1.75] text-[#5f7268]">
            Sign up to report waste issues, follow cleanups, or manage sanitation operations. Your account is saved on this device for quick access next time.
          </p>
          <div className="flex flex-col gap-3">
            {userTypes.map((t) => (
              <div key={t.value} className={`flex items-start gap-3.5 rounded-2xl border px-4 py-3.5 transition ${form.userType === t.value ? "border-[#f0c97a] bg-[#fffaf1] shadow-[0_8px_18px_rgba(243,154,45,0.12)]" : "border-[#dfeae4] bg-white"}`}>
                <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${form.userType === t.value ? "bg-[#f39a2d] shadow-[0_0_0_4px_rgba(243,154,45,0.14)]" : "bg-[#b9cec2]"}`} />
                <div>
                  <p className="m-0 text-sm font-extrabold text-[#1e3a2d]">{t.label}</p>
                  <p className="m-0 mt-1 text-[13px] text-[#657a70]">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <form className="rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)] sm:p-8" onSubmit={onSubmit}>
          <div className="mb-6">
            <h2 className="m-0 mb-1.5 text-[28px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">Create account</h2>
            <p className="m-0 text-[15px] text-[#5f7268]">Fill in your details to get started.</p>
          </div>
          {error && <div className="mb-4 rounded-xl border border-[#f4cfc9] bg-[#fdeae8] px-3.5 py-3 text-sm font-semibold text-[#b84a3d]" role="alert">{error}</div>}

          <div className="mb-4"><label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="fullName">Full name</label><input id="fullName" className={inputCls} value={form.fullName} onChange={(e) => set("fullName", e.target.value)} placeholder="e.g. Amina Nfor" autoComplete="name" required /></div>
          <div className="mb-4"><label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="address">Address</label><input id="address" className={inputCls} value={form.address} onChange={(e) => set("address", e.target.value)} placeholder="Neighborhood, city" autoComplete="street-address" required /></div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="mb-4"><label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="phone">Phone number</label><input id="phone" className={inputCls} type="tel" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+237 6XX XXX XXX" autoComplete="tel" required /></div>
            <div className="mb-4"><label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="userType">User type</label>
              <select id="userType" className={inputCls} value={form.userType} onChange={(e) => set("userType", e.target.value as UserType)}>
                {userTypes.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
          </div>
          <div className="mb-4"><label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="email">Email address</label><input id="email" className={inputCls} type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="you@example.com" autoComplete="email" required /></div>
          <div className="mb-4"><label className="mb-1.5 block text-[13px] font-bold text-[#355243]" htmlFor="password">Password</label><input id="password" className={inputCls} type="password" value={form.password} onChange={(e) => set("password", e.target.value)} placeholder="At least 6 characters" autoComplete="new-password" minLength={6} required /></div>

          <button type="submit" className="mt-2 inline-flex w-full items-center justify-center rounded-xl bg-[#f39a2d] px-5 py-3.5 text-[16px] font-bold text-white shadow-[0_8px_18px_rgba(243,154,45,0.28)] transition hover:brightness-95 disabled:opacity-70" disabled={loading}>
            {loading ? "Creating account..." : "Create account"}
          </button>
          <p className="mt-5 mb-0 text-center text-sm text-[#5f7268]">Already have an account? <Link href="/login" className="font-extrabold text-[#1a7a42] hover:text-[#d67d00] hover:underline">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}
