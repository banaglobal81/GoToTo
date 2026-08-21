const ROWS = [
  {
    label: "Unit per token",
    gototo: "1 gram of gold (~$145)",
    tether: "1 troy oz (~$4,500)",
    pax: "1 troy oz (~$4,500)",
  },
  {
    label: "Minimum physical redemption",
    gototo: "1 gram at partner gold shops",
    tether: "430 oz (~$1.9M)",
    pax: "Full-size bars",
  },
  {
    label: "Reserve transparency",
    gototo: "Real-time + monthly",
    tether: "Quarterly",
    pax: "Monthly",
  },
  {
    label: "Regulatory base",
    gototo: "Thailand / ASEAN",
    tether: "El Salvador",
    pax: "United States",
  },
];

export function Comparison() {
  return (
    <section className="flex flex-col gap-8 border-t border-border-subtle px-4 py-16 sm:gap-9 sm:px-8 sm:py-20 lg:px-20 lg:py-[88px]">
      <div className="flex max-w-[680px] flex-col gap-2">
        <div className="font-mono text-xs tracking-[0.2em] text-gold">WHY GOTOTO</div>
        <h2 className="font-display text-[28px] font-bold sm:text-[32px] lg:text-[36px]">
          A clear look at how we compare
        </h2>
      </div>

      <div className="relative">
        <div className="overflow-x-auto rounded-2xl border border-border-subtle">
          <div className="min-w-[720px] bg-card">
            <div className="grid grid-cols-4 gap-0 border-b border-border-subtle bg-ink-2 px-6 py-4 font-display text-sm font-semibold text-muted sm:px-[30px]">
              <div>Terms</div>
              <div className="text-gold">GOTOTO</div>
              <div>Tether Gold</div>
              <div>PAX Gold</div>
            </div>
            {ROWS.map((row, i) => (
              <div
                key={row.label}
                className={`grid grid-cols-4 gap-0 px-6 py-4 text-[15px] text-cream sm:px-[30px] ${
                  i < ROWS.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="text-muted">{row.label}</div>
                <div className="font-semibold text-gold">{row.gototo}</div>
                <div>{row.tether}</div>
                <div>{row.pax}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 rounded-r-2xl bg-gradient-to-l from-card to-transparent sm:hidden" />
      </div>

      <div className="text-[13px] text-muted">
        Competitor data as of Aug 2026 from each issuer&apos;s public materials · Not investment
        advice
      </div>
    </section>
  );
}
