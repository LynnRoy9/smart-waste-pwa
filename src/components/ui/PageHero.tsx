type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  align?: "start" | "between";
};

export function PageHero({ eyebrow, title, description, action, align = "start" }: PageHeroProps) {
  return (
    <div className={`page-hero ${align === "between" ? "page-hero-between" : ""}`}>
      <div>
        <p className="eyebrow plain" style={{ marginBottom: 8 }}>{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action ? <div className="page-hero-action">{action}</div> : null}
      <style>{`
        .page-hero-between { display: flex; justify-content: space-between; gap: 20px; align-items: flex-start; flex-wrap: wrap; }
        .page-hero-action { padding-top: 10px; }
      `}</style>
    </div>
  );
}
