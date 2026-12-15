import Link from "next/link";

const roles = [
  { href: "/report", label: "Citizen reporting & updates", dot: "bg-[#f39a2d]" },
  { href: "/operator", label: "Hysacam operator map & queue", dot: "bg-[#2fb86a]" },
  { href: "/admin", label: "City admin dashboard", dot: "bg-[#2fb86a]" },
];

export function RoleSection() {
  return (
    <section className="border-y border-[#e4eee8] bg-[#f1f8f4] py-10 sm:py-12">
      <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-start gap-9 sm:w-[min(1180px,calc(100%-48px))] lg:grid-cols-[1.1fr_1fr]">
        <div className="reveal">
          <p className="m-0 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">Built for every role</p>
          <h2 className="mt-2 mb-0 text-[clamp(26px,3.5vw,36px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">One platform, three powerful views</h2>
          <p className="mt-3 mb-0 max-w-[520px] text-[16px] leading-7 text-[#5f7268]">
            Whether you&apos;re a citizen reporting a bin, an operator clearing it, or an admin tracking the city — EcoWatch keeps everyone in sync.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            {roles.map((r) => (
              <Link key={r.href} href={r.href} className="group flex items-center gap-3 rounded-xl border border-[#dce9e2] bg-white px-4 py-3.5 font-bold text-[#244235] no-underline transition duration-200 hover:-translate-y-0.5 hover:border-[#b9d9c7] hover:bg-[#fbfefd] hover:shadow-[0_10px_20px_rgba(22,48,36,0.05)]">
                <span className={`h-2.5 w-2.5 flex-none rounded-full ${r.dot}`} />
                <span>{r.label}</span>
                <span className="ml-auto text-[#8aa095] transition-transform group-hover:translate-x-0.5">→</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="reveal reveal-delay-2 rounded-2xl border border-[#dbe9e1] bg-white p-6 shadow-[0_6px_18px_rgba(22,48,36,0.04)] transition duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(22,48,36,0.09)]">
          <h3 className="m-0 mb-4 text-[18px] font-[800] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">This week&apos;s impact</h3>
          <div className="flex flex-col gap-2.5">
            <div className="mt-1 flex items-baseline justify-between gap-4 text-sm"><span className="text-[#5f7268]">Reports resolved</span><strong className="text-[20px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">312</strong></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#e9efec]"><span className="block h-full w-[78%] rounded-full bg-gradient-to-r from-[#2fb86a] to-[#1f8f4e]" /></div>
            <div className="mt-1 flex items-baseline justify-between gap-4 text-sm"><span className="text-[#5f7268]">Avg. response time</span><strong className="text-[20px] font-[800] text-[#1a7a42] [font-family:var(--font-display),var(--font-body),sans-serif]">4.2 hrs</strong></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#e9efec]"><span className="block h-full w-[64%] rounded-full bg-gradient-to-r from-[#f6b25a] to-[#f39a2d]" /></div>
            <div className="mt-1 flex items-baseline justify-between gap-4 text-sm"><span className="text-[#5f7268]">Citizen satisfaction</span><strong className="text-[20px] font-[800] text-[#173a2a] [font-family:var(--font-display),var(--font-body),sans-serif]">92%</strong></div>
            <div className="h-2.5 overflow-hidden rounded-full bg-[#e9efec]"><span className="block h-full w-[92%] rounded-full bg-gradient-to-r from-[#2fb86a] to-[#1f8f4e]" /></div>
          </div>
          <div className="mt-5 flex items-start gap-3 rounded-xl border border-[#dbeade] bg-[#f3faf6] p-4">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#1f8f4e" strokeWidth="1.8" className="mt-0.5 flex-none"><path d="M20 6 9 17l-5-5"/></svg>
            <p className="m-0 text-[13px] leading-6 text-[#5f7268]">Resolution time down <strong className="text-[#1a7a42]">22%</strong> compared to last month.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
