import { GoldBar } from "./GoldBar";

const STATS = [
  { value: "0.10%", label: "Mint & redemption fee" },
  { value: "1 gram", label: "Minimum physical redemption" },
  { value: "$0", label: "Storage & custody fees" },
  { value: "24/7", label: "Trade & transfer anytime" },
];

export function Hero() {
  return (
    <div
      className="flex flex-col items-center gap-0 px-4 pt-16 pb-14 text-center sm:px-8 sm:pt-20 sm:pb-16 lg:px-20 lg:pt-[88px] lg:pb-[72px]"
      style={{
        background:
          "radial-gradient(ellipse 900px 480px at 50% 115%, rgba(217,169,39,0.16), rgba(15,13,9,0) 70%)",
      }}
    >
      <div className="flex items-center gap-2 rounded-full border border-border-subtle bg-gold/[0.06] px-4 py-1.5 text-xs font-medium text-gold sm:text-[13px]">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="shrink-0">
          <path
            d="M12 3 L20 7 V12 C20 17 16.5 20.5 12 22 C7.5 20.5 4 17 4 12 V7 Z"
            stroke="#D9A927"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M9 12 L11.2 14.2 L15.5 9.8"
            stroke="#D9A927"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>100% backed by physical gold · Verifiable in real time</span>
      </div>

      <h1 className="mt-6 max-w-[940px] text-balance font-display text-[40px] font-bold leading-[1.22] sm:text-[52px] lg:mt-7 lg:text-[62px]">
        One gram of real gold
        <br />
        in every token
      </h1>

      <p className="mt-5 max-w-[640px] text-base leading-[1.8] text-muted sm:text-lg lg:text-[19px]">
        Buy, hold, transfer, and redeem physical gold from as little as 1 gram at partner gold
        shops — start with less than a dollar.
      </p>

      <div className="mt-8 flex flex-col gap-3.5 sm:flex-row lg:mt-[34px]">
        <a
          href="#"
          className="flex h-[54px] items-center justify-center rounded-md bg-gold px-9 text-base font-semibold text-ink transition-colors hover:bg-gold-light"
        >
          Start saving gold
        </a>
        <a
          href="#"
          className="flex h-[54px] items-center justify-center gap-2 rounded-md border border-border-strong px-7 text-base font-semibold text-cream transition-colors hover:border-gold hover:bg-card"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path
              d="M2 12 C4.5 7 8 4.5 12 4.5 C16 4.5 19.5 7 22 12 C19.5 17 16 19.5 12 19.5 C8 19.5 4.5 17 2 12 Z"
              stroke="#EDE8DD"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="12" r="3" stroke="#EDE8DD" strokeWidth="2" />
          </svg>
          <span>View live reserves</span>
        </a>
      </div>

      <div className="mt-12 lg:mt-[60px]">
        <GoldBar />
      </div>

      <div className="mt-10 grid w-full max-w-[560px] grid-cols-2 gap-x-6 gap-y-8 border-t border-border-subtle pt-8 sm:flex sm:max-w-none sm:justify-center sm:gap-12 lg:mt-[52px] lg:gap-[72px] lg:pt-[34px]">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1">
            <div className="font-mono text-2xl font-semibold text-gold sm:text-[26px]">
              {stat.value}
            </div>
            <div className="text-[13px] text-muted">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
