import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { CertificationGrid } from '@/components/certification-grid'
import { InquiryCta } from '@/components/home-sections'
import { ScrollReveal } from '@/components/scroll-reveal'
import { getTenantCmsData } from '@/lib/cms-data'
import { qcSteps } from '@/lib/mock-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Quality and certifications',
  description: 'U.S. FDA registration, HACCP certification, cleanroom workshops and in-house QC lab at BOLECHANG.',
}

export default async function QualityPage() {
  const { galleries } = await getTenantCmsData()
  return (
    <>
      <PageIntro title="Quality and certifications">
        Cleanroom workshops, an in-house QC laboratory and active certificates verifiable against issuing records.
      </PageIntro>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold">Active certifications</h2>
          <div className="mt-8">
            <CertificationGrid detailed />
          </div>
        </ScrollReveal>
      </section>

      <section className="bg-ink py-14 text-ink-foreground">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold">Cleanroom workshops and QC laboratory</h2>
            <p className="mt-2 max-w-2xl text-ink-foreground/80">
              Hygiene entry protocols, cleanroom sorting and packaging lines, and batch-level laboratory inspection.
            </p>
          </ScrollReveal>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {galleries.factory.map((src, idx) => (
              <ScrollReveal key={src} delayMs={(idx % 3) * 60}>
                <img
                  src={src}
                  alt={`BOLECHANG cleanroom production and food safety inspection view ${idx + 1}`}
                  loading="lazy"
                  width={640}
                  height={480}
                  className="aspect-[4/3] w-full rounded-lg object-cover"
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
        <ScrollReveal>
          <h2 className="text-3xl font-bold">How we control quality</h2>
        </ScrollReveal>
        <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {qcSteps.map((s, i) => (
            <li key={s.title}>
              <ScrollReveal delayMs={i * 60} className="h-full">
                <div className="h-full rounded-lg border border-border bg-card p-5">
                  <span className="font-display text-2xl font-bold tabular-nums text-safe">{i + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </section>

      <InquiryCta />
    </>
  )
}
