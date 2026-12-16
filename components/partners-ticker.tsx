import { retailPartners } from '@/lib/mock-data'

export function PartnersTicker() {
  const list = [...retailPartners, ...retailPartners]
  return (
    <section aria-labelledby="partners-heading" className="border-b border-border bg-card py-10">
      <h2 id="partners-heading" className="mx-auto max-w-7xl px-4 text-xl font-semibold lg:px-8">
        Supplied to retail partners across Asia and beyond
      </h2>
      <div className="marquee mt-6 overflow-hidden" tabIndex={0} aria-label="Retail partner names">
        <ul className="marquee-track flex w-max items-center gap-14 pr-14">
          {list.map((name, i) => (
            <li key={`${name}-${i}`} aria-hidden={i >= retailPartners.length} className="whitespace-nowrap font-display text-2xl font-semibold text-foreground/70">
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
