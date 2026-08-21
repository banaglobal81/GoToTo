export function CtaBand() {
  return (
    <div
      className="flex flex-col items-center gap-4 border-t border-border-subtle px-4 py-20 text-center sm:px-8 sm:py-24 lg:px-20 lg:py-24"
      style={{
        background:
          "radial-gradient(ellipse 700px 340px at 50% 0%, rgba(217,169,39,0.12), rgba(15,13,9,0) 70%)",
      }}
    >
      <h2 className="max-w-[800px] font-display text-[28px] font-bold leading-[1.35] sm:text-[34px] lg:text-[40px]">
        A new way to save in gold —<br />
        more transparent than ever
      </h2>
      <p className="max-w-[560px] text-base text-muted sm:text-[17px]">
        Open an account, verify your identity, and own real gold in minutes.
      </p>
      <div className="mt-2.5 flex flex-col gap-3.5 sm:flex-row">
        <a
          href="#"
          className="flex h-[54px] items-center justify-center rounded-md bg-gold px-9 text-base font-semibold text-ink transition-colors hover:bg-gold-light sm:px-[38px]"
        >
          Get started
        </a>
        <a
          href="#"
          className="flex h-[54px] items-center justify-center rounded-md border border-border-strong px-7 text-base font-semibold text-cream transition-colors hover:border-gold hover:bg-card sm:px-[30px]"
        >
          Read the policy paper
        </a>
      </div>
    </div>
  );
}
