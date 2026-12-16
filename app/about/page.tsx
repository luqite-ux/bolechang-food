import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { InquiryCta } from '@/components/home-sections'
import { ScrollReveal } from '@/components/scroll-reveal'
import { getTenantCmsData } from '@/lib/cms-data'
import { assets, retailPartners } from '@/lib/mock-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'About us',
  description: 'Guangdong Lvye Food Technology Co., Ltd. has manufactured and exported snack foods from Jieyang since 2003.',
}

export default async function AboutPage() {
  const { company, galleries } = await getTenantCmsData()
  const facts = [
    ['Founded', String(company.founded)],
    ['Factory area', company.factoryArea],
    ['Workshops', String(company.workshops)],
    ['Monthly capacity', company.monthlyCapacity],
  ]

  return (
    <>
      <PageIntro title="Snack manufacturing and export since 2003">
        {company.legalName} develops, manufactures and exports snack foods under the BOLECHANG brand and for global private-label partners.
      </PageIntro>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-2 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold">Heritage and manufacturing scale</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            For {company.years} years our team has focused on snack food R&amp;D, manufacturing and international export. Today our factory in Jieyang covers {company.factoryArea} with {company.workshops} dedicated workshops and automated packaging lines.
          </p>
          <dl className="mt-8 grid grid-cols-2 gap-4">
            {facts.map(([k, v]) => (
              <div key={k} className="rounded-lg border border-border bg-card p-4">
                <dt className="text-sm text-muted-foreground">{k}</dt>
                <dd className="mt-1 text-xl font-semibold tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </ScrollReveal>
        <ScrollReveal delayMs={80}>
          <img
            src={assets.factoryExterior}
            alt="Guangdong Lvye Food Technology factory building exterior"
            loading="lazy"
            width={900}
            height={675}
            className="w-full rounded-lg object-cover"
          />
        </ScrollReveal>
      </section>

      <section className="bg-card py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold">Export footprint and retail channels</h2>
            <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
              We supply importers and retail chains across {company.markets.join(', ')}.
            </p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {company.markets.map((m) => (
                <li key={m} className="rounded-md border border-border bg-background px-4 py-2 font-medium">{m}</li>
              ))}
            </ul>
            <h3 className="mt-10 text-xl font-semibold">Retail partners</h3>
            <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2 text-lg text-foreground/80">
              {retailPartners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold">Our team</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">
            Dedicated production, R&amp;D, packaging design and export coordination teams in Jieyang, Guangdong.
          </p>
        </ScrollReveal>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {galleries.team.map((src, idx) => (
            <ScrollReveal key={src} delayMs={(idx % 3) * 60}>
              <img
                src={src}
                alt={`BOLECHANG manufacturing and export team view ${idx + 1}`}
                loading="lazy"
                width={640}
                height={480}
                className="aspect-[4/3] w-full rounded-lg object-cover"
              />
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-card py-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold">International exhibitions and buyer meetings</h2>
            <p className="mt-2 max-w-2xl text-muted-foreground">
              Showcasing BOLECHANG snack assortments and custom OEM/ODM packaging at SIAL Shanghai and regional trade fairs.
            </p>
          </ScrollReveal>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {galleries.exhibitions.map((src, idx) => (
              <ScrollReveal key={src} delayMs={(idx % 4) * 50}>
                <img
                  src={src}
                  alt={`BOLECHANG trade exhibition booth and international buyer showcase ${idx + 1}`}
                  loading="lazy"
                  width={560}
                  height={420}
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <InquiryCta />
    </>
  )
}
