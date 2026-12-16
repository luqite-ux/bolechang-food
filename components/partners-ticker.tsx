const partners: { name: string; logo?: string; accent?: string; abbr?: string; sub?: string }[] = [
  { name: '7-Eleven', logo: '/partners/7-eleven.png' },
  { name: 'Big C', logo: '/partners/big-c.png' },
  { name: 'AEON', logo: '/partners/aeon.png' },
  { name: 'OCE', accent: '#111827', abbr: 'OCE', sub: 'Lifestyle' },
  { name: 'Yonghui', accent: '#D9232E', abbr: 'YONGHUI', sub: 'Superstores' },
  { name: 'Meiyijia', accent: '#E52329', abbr: 'MEIYIJIA', sub: 'Convenience' },
  { name: 'Xinjiayi', accent: '#0D7A43', abbr: 'XINJIAYI', sub: 'Retail' },
  { name: 'LAMSON', accent: '#005BAC', abbr: 'LAMSON', sub: 'Chain' },
  { name: 'Zhao Yiming', accent: '#E6332A', abbr: 'ZHAO YIMING', sub: 'Snacks' },
  { name: 'Haoxianglai', accent: '#D97706', abbr: 'HAOXIANGLAI', sub: 'Snacks' },
]

export function PartnersTicker() {
  const list = [...partners, ...partners]
  return (
    <section aria-labelledby="partners-heading" className="border-b border-border bg-card py-10">
      <h2 id="partners-heading" className="mx-auto max-w-7xl px-4 text-xl font-semibold lg:px-8">
        Supplied to retail partners across Asia and beyond
      </h2>
      <div className="marquee mt-6 overflow-hidden" tabIndex={0} aria-label="Retail partner logos">
        <ul className="marquee-track flex w-max items-center gap-6 pr-6">
          {list.map((p, i) => (
            <li
              key={`${p.name}-${i}`}
              aria-hidden={i >= partners.length}
              className="flex h-16 min-w-[152px] items-center justify-center rounded-lg border border-border bg-background px-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              {p.logo ? (
                <img
                  src={p.logo}
                  alt={p.name}
                  className="max-h-10 max-w-[116px] w-auto object-contain"
                  loading="lazy"
                />
              ) : (
                <div className="flex items-center gap-2.5 whitespace-nowrap">
                  <span
                    className="inline-block size-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: p.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-display text-base font-extrabold tracking-tight text-foreground">
                    {p.abbr}
                  </span>
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
