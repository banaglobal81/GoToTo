const NAV_LINKS = ["How it works", "Transparency", "Fees", "FAQ"];

export function Header() {
  return (
    <header className="flex items-center justify-between border-b border-border-subtle px-4 py-4 sm:px-8 lg:px-20">
      <div className="flex items-center gap-2.5">
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <rect x="4" y="10" width="20" height="12" rx="2" stroke="#D9A927" strokeWidth="2" />
          <path d="M9 10 L11 5 H17 L19 10" stroke="#D9A927" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10.5 16 H17.5" stroke="#D9A927" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="font-display text-xl font-bold tracking-wide text-cream">GOTOTO</div>
      </div>

      <nav className="hidden items-center gap-9 text-[15px] font-medium text-muted lg:flex">
        {NAV_LINKS.map((link) => (
          <a key={link} href="#" className="text-muted hover:text-cream">
            {link}
          </a>
        ))}
      </nav>

      <a
        href="#"
        className="flex h-10 items-center rounded-md bg-gold px-4 text-sm font-semibold text-ink hover:text-ink sm:h-11 sm:px-6 sm:text-[15px]"
      >
        Get started
      </a>
    </header>
  );
}
