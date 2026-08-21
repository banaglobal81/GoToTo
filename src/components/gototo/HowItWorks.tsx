const STEPS = [
  {
    title: "1 · Buy gold as tokens",
    body: "From just 0.001 gram (~$0.15), paid in fiat or stablecoins. The price tracks the real gold market, with one flat 0.10% fee.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="8" stroke="#D9A927" strokeWidth="2" />
        <path
          d="M12 8 V16 M9 10.5 C9 9.5 10 9 12 9 C14 9 15 9.7 15 10.7 C15 13.2 9 12.7 9 15 C9 16 10 16.6 12 16.6 C14 16.6 15 16 15 15"
          stroke="#D9A927"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "2 · Hold, transfer, or put it to work",
    body: "Keep it in your own wallet, send it to anyone 24/7 with zero storage fees — or use it as collateral and earn in DeFi.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="6" width="18" height="13" rx="2" stroke="#D9A927" strokeWidth="2" />
        <path d="M3 10 H21" stroke="#D9A927" strokeWidth="2" />
        <path d="M7 15 H11" stroke="#D9A927" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "3 · Redeem for physical gold",
    body: "Exchange for real gold from just 1 gram at partner gold shops nationwide — or cash out within one business day.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="11" width="14" height="8" rx="1.5" stroke="#D9A927" strokeWidth="2" />
        <path d="M8 11 L9.5 6.5 H14.5 L16 11" stroke="#D9A927" strokeWidth="2" strokeLinejoin="round" />
        <path d="M9.5 15 H14.5" stroke="#D9A927" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section className="flex flex-col gap-8 border-t border-border-subtle px-4 py-16 sm:gap-9 sm:px-8 sm:py-20 lg:px-20 lg:py-[88px]">
      <div className="flex max-w-[720px] flex-col gap-2">
        <div className="font-mono text-xs tracking-[0.2em] text-gold">HOW IT WORKS</div>
        <h2 className="font-display text-[28px] font-bold sm:text-[32px] lg:text-[36px]">
          As easy as a transfer, as solid as gold
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {STEPS.map((step) => (
          <div
            key={step.title}
            className="flex flex-col gap-3.5 rounded-xl border border-border-subtle bg-card p-6 sm:p-[30px]"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-[10px] bg-gold/10">
              {step.icon}
            </div>
            <div className="font-display text-lg font-semibold text-cream sm:text-xl">
              {step.title}
            </div>
            <div className="text-[15px] text-muted">{step.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
