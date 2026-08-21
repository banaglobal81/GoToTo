import { MOCK_RESERVE_STATUS, type ReserveStatus } from "@/lib/reserve-status";

function formatGrams(grams: number) {
  return `${grams.toLocaleString("en-US")} g`;
}

function formatBackingRatio(percent: number) {
  return `${percent.toFixed(2)}%`;
}

interface ProofOfReservesProps {
  /**
   * Defaults to demo/mock data. Once the reserves API exists, fetch a
   * real `ReserveStatus` (in the server component that renders this
   * page) and pass it in here — nothing else in this component changes.
   */
  status?: ReserveStatus;
}

export function ProofOfReserves({ status = MOCK_RESERVE_STATUS }: ProofOfReservesProps) {
  const reserveStats = [
    { label: "Gold in vault", value: formatGrams(status.goldInVaultGrams), accent: false },
    {
      label: "Tokens in circulation",
      value: status.tokensInCirculation.toLocaleString("en-US"),
      accent: false,
    },
    {
      label: "Backing ratio",
      value: formatBackingRatio(status.backingRatioPercent),
      accent: true,
    },
    { label: "Latest attestation", value: status.latestAttestation, accent: false },
  ];

  return (
    <section className="flex flex-col items-start gap-10 border-t border-border-subtle bg-ink-2 px-4 py-16 sm:px-8 sm:py-20 lg:flex-row lg:items-center lg:gap-16 lg:px-20 lg:py-[88px]">
      <div className="flex max-w-[560px] flex-col gap-4 lg:gap-[18px]">
        <div className="font-mono text-xs tracking-[0.2em] text-gold">PROOF OF RESERVES</div>
        <h2 className="font-display text-[28px] font-bold leading-[1.35] sm:text-[32px] lg:text-[36px]">
          Don&apos;t trust us —<br />
          verify it yourself, any second
        </h2>
        <p className="text-base leading-[1.8] text-muted">
          Gold reserves are published on-chain through independent oracles and matched against
          token supply in real time, backed by monthly attestations from independent auditors and
          a public bar registry searchable by serial number — a higher transparency standard than
          any major gold token issuer on the market.
        </p>
        <a
          href="#"
          className="mt-1.5 flex h-[54px] w-fit items-center gap-2 rounded-md bg-gold px-7 text-base font-semibold text-ink transition-colors hover:bg-gold-light"
        >
          View reserves now
        </a>
      </div>

      <div className="flex w-full flex-grow flex-col rounded-2xl border border-border-subtle bg-card p-6 sm:p-[30px]">
        <div className="flex items-center justify-between border-b border-border-subtle pb-[18px]">
          <div className="text-[13px] text-muted">
            Reserve status · updated {status.updatedSecondsAgo} seconds ago
          </div>
          {status.isLive && (
            <div className="flex items-center gap-1.5 text-xs text-live">
              <svg width="8" height="8" viewBox="0 0 8 8">
                <circle cx="4" cy="4" r="4" fill="#7FBF7F" />
              </svg>
              <span>LIVE</span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-2 gap-5 pt-6 sm:gap-6 lg:pt-[24px]">
          {reserveStats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <div className="text-xs text-muted">{stat.label}</div>
              <div
                className={`font-mono text-2xl font-semibold sm:text-[28px] ${
                  stat.accent ? "text-gold" : "text-cream"
                }`}
              >
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 text-[11px] text-muted lg:pt-[18px]">
          * Sample figures for design purposes
        </div>
      </div>
    </section>
  );
}
