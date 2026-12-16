import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { InquiryCta, WorkflowSection } from '@/components/home-sections'
import { ScrollReveal } from '@/components/scroll-reveal'
import { getTenantCmsData } from '@/lib/cms-data'
import { oemFormats } from '@/lib/mock-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'OEM / ODM private label',
  description: 'Private-label snacks with custom packaging: display boxes, stand-up pouches, gift boxes and jars.',
}

export default async function OemOdmPage() {
  const { company, galleries } = await getTenantCmsData()
  const capacity = [
    ['Monthly capacity', company.monthlyCapacity],
    ['Daily capacity', company.dailyCapacity],
    ['Maximum single order', company.maxOrder],
    ['Standard lead time', company.leadTime],
  ]

  return (
    <>
      <PageIntro title="Private label and custom packaging">
        Our design and R&amp;D team develops recipes and retail packaging to your brand specification, from first sample to loaded export container.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold">Packaging formats</h2>
        </ScrollReveal>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {oemFormats.map((f, idx) => (
            <li key={f.name}>
              <ScrollReveal delayMs={idx * 60} className="h-full">
                <div className="h-full overflow-hidden rounded-lg border border-border bg-card">
                  <div className="overflow-hidden bg-white">
                    <img
                      src={f.image}
                      alt={f.name}
                      loading="lazy"
                      width={480}
                      height={480}
                      className="aspect-square w-full object-cover object-center"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-semibold">{f.name}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
                  </div>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </section>

      <WorkflowSection title="Customization workflow" />

      <section className="bg-ink py-14 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold">Production capacity</h2>
            <dl className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {capacity.map(([k, v]) => (
                <div key={k} className="rounded-lg border border-ink-foreground/20 p-5">
                  <dt className="text-sm text-ink-foreground/80">{k}</dt>
                  <dd className="mt-1 text-2xl font-semibold tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold">Warehousing, container loading and export logistics</h2>
          <p className="mt-3 max-w-3xl text-lg text-muted-foreground">
            Orders are palletized, inspected and loaded directly at our Jieyang facility for markets including {company.markets.join(', ')}. We prepare export documentation under our active Jieyang Customs filing.
          </p>
        </ScrollReveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {galleries.logistics.map((src, idx) => (
            <ScrollReveal key={src} delayMs={(idx % 4) * 50}>
              <img
                src={src}
                alt={`BOLECHANG factory warehouse and export container loading ${idx + 1}`}
                loading="lazy"
                width={600}
                height={450}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <InquiryCta />
    </>
  )
}
