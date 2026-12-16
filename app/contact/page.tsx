import type { Metadata } from 'next'
import { MapPin, Phone } from 'lucide-react'
import { PageIntro } from '@/components/page-intro'
import { RfqForm } from '@/components/rfq-form'
import { QuoteSummary } from '@/components/quote-summary'
import { getTenantCmsData } from '@/lib/cms-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contact and request a quote',
  description: 'Send a request for quotation to BOLECHANG. Four required fields, reply with sample and quotation details.',
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string }> }) {
  const [{ product }, { company, categories, products }] = await Promise.all([
    searchParams,
    getTenantCmsData(),
  ])
  return (
    <>
      <PageIntro title="Request a quote">Four required fields. Add optional project specifications if you have them.</PageIntro>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 lg:grid-cols-[3fr_2fr] lg:px-8">
        <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
          <RfqForm initialSelection={product ?? ''} categories={categories} products={products} />
        </div>
        <aside className="flex flex-col gap-6">
          <QuoteSummary />
          <section className="rounded-lg bg-ink p-6 text-ink-foreground">
            <h2 className="text-xl font-semibold">Factory contact</h2>
            <p className="mt-4 flex items-start gap-3">
              <Phone className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <a href={company.phoneHref} className="underline underline-offset-4 tabular-nums">{company.phone}</a>
            </p>
            <p className="mt-3 flex items-start gap-3">
              <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
              <span>{company.address}</span>
            </p>
          </section>
        </aside>
      </div>
    </>
  )
}
