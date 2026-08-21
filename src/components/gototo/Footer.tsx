const FOOTER_COLUMNS = [
  { title: "Product", links: ["Buy gold", "Redeem gold", "Reserves"] },
  { title: "Company", links: ["About us", "Policy paper", "Contact"] },
  { title: "Legal", links: ["Terms of service", "Privacy policy", "Risk disclosure"] },
];

export function Footer() {
  return (
    <footer className="flex flex-col gap-6 border-t border-border-subtle px-4 pt-12 pb-14 text-muted sm:px-8 lg:px-20 lg:pt-[52px] lg:pb-[60px]">
      <div className="flex flex-col items-start gap-10 sm:flex-row sm:justify-between">
        <div className="flex flex-col gap-2.5">
          <div className="font-display text-lg font-bold tracking-wide text-cream">GOTOTO</div>
          <div className="max-w-[400px] text-[13px]">
            A digital token backed by physical gold, operating under Thailand&apos;s digital asset
            framework · License no. [TBD]
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 text-sm sm:grid-cols-3 sm:gap-14">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="flex flex-col gap-2">
              <div className="text-[13px] font-semibold text-cream">{column.title}</div>
              {column.links.map((link) => (
                <a key={link} href="#" className="text-muted hover:text-cream">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-border-subtle pt-5 text-xs leading-[1.7]">
        Digital assets involve risk and gold prices can fluctuate. Please study the information
        carefully before investing · Nothing on this page is investment advice.
      </div>
    </footer>
  );
}
