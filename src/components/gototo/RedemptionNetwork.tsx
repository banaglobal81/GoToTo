const OPTIONS = [
  { value: "1 g", body: "Small bars or jewelry, picked up at the counter" },
  { value: "1 baht", body: "15.244 g bar, Thai Gold Traders Association standard" },
  { value: "1 kg", body: "Fully insured delivery straight from the vault" },
  { value: "T+1", body: "Or redeem for cash within one business day" },
];

export function RedemptionNetwork() {
  return (
    <section className="flex flex-col items-start gap-10 border-t border-border-subtle bg-ink-2 px-4 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:gap-16 lg:px-20 lg:py-[88px]">
      <div className="flex max-w-[560px] flex-col gap-4">
        <div className="font-mono text-xs tracking-[0.2em] text-gold">REDEEM ANYWHERE</div>
        <h2 className="font-display text-[28px] font-bold leading-[1.35] sm:text-[32px] lg:text-[36px]">
          Gold on your phone,
          <br />
          real gold in your hand
        </h2>
        <p className="text-base leading-[1.8] text-muted">
          The major gold tokens only let you touch physical gold if you hold around two million
          dollars&apos; worth. Gototo is designed the other way around: once you hold 1 gram, walk
          into a partner gold shop, verify your identity, and take real gold home.
        </p>
        <div className="mt-2 flex gap-8">
          <div className="flex flex-col gap-0.5">
            <div className="font-mono text-2xl font-semibold text-cream">[XX]</div>
            <div className="text-[13px] text-muted">Partner gold shops at launch</div>
          </div>
          <div className="flex flex-col gap-0.5">
            <div className="font-mono text-2xl font-semibold text-cream">3–7 days</div>
            <div className="text-[13px] text-muted">To receive gold after confirmation</div>
          </div>
        </div>
      </div>

      <div className="grid w-full flex-grow grid-cols-2 gap-3 sm:gap-4">
        {OPTIONS.map((option) => (
          <div
            key={option.value}
            className="flex flex-col gap-2 rounded-xl border border-border-subtle bg-card p-6"
          >
            <div className="font-display text-2xl font-bold text-gold sm:text-[26px]">
              {option.value}
            </div>
            <div className="text-sm text-muted">{option.body}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
