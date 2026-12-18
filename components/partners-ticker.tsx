const partners = [
  { name: '7-Eleven', logo: '/partners/7-eleven.png', rounded: false },
  { name: 'Big C', logo: '/partners/big-c.png', rounded: false },
  { name: 'AEON', logo: '/partners/aeon.png', rounded: false },
  { name: 'O.C.E.', logo: '/partners/oce.png', rounded: false },
  { name: 'LAWSON', logo: '/partners/lawson.svg', rounded: false },
  { name: 'Yonghui Superstores', logo: '/partners/yonghui.png', rounded: false },
  { name: 'Meiyijia', logo: '/partners/meiyijia.png', rounded: false },
  { name: 'Xinjiayi', logo: '/partners/xinjiayi.png', rounded: true },
  { name: 'Zhao Yiming Snacks', logo: '/partners/zhaoyiming.png', rounded: false },
  { name: 'Haoxianglai Snacks', logo: '/partners/haoxianglai.png', rounded: true },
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
              className="flex h-16 min-w-[164px] items-center justify-center rounded-lg border border-border bg-background px-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
            >
              <img
                src={p.logo}
                alt={p.name}
                className={
                  p.rounded
                    ? 'max-h-11 max-w-[128px] w-auto rounded object-contain'
                    : 'max-h-10 max-w-[128px] w-auto object-contain'
                }
                loading="lazy"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
