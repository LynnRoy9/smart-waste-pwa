type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  align?: "start" | "between";
};

export function PageHero({ eyebrow, title, description, action, align = "start" }: PageHeroProps) {
  return (
    <div className={`py-7 pb-2 ${align === "between" ? "flex flex-wrap items-start justify-between gap-5" : ""}`}>
      <div>
        <p className="m-0 mb-2 text-[13px] font-bold uppercase tracking-[0.04em] text-[#1a7a42]">{eyebrow}</p>
        <h1 className="m-0 mb-1.5 text-[clamp(26px,4vw,38px)] font-[800] tracking-[-0.02em] text-[#163024] [font-family:var(--font-display),var(--font-body),sans-serif]">{title}</h1>
        <p className="m-0 max-w-[720px] text-[16px] leading-7 text-[#5f7268]">{description}</p>
      </div>
      {action ? <div className="pt-2">{action}</div> : null}
    </div>
  );
}
