'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ClipboardCheck, Factory, FlaskConical, PackageCheck, Ship } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { assets } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const steps = [
  {
    num: '01',
    title: 'Brief & category fit',
    summary: 'Share your target market, retail channel, flavor direction and target format. We match existing recipes or scope a new range.',
    deliverable: 'Product shortlist & format proposal',
    timing: '1–2 business days',
    image: assets.chocolateGiftBox,
    alt: 'BOLECHANG retail confectionery and gift box range',
    icon: ClipboardCheck,
  },
  {
    num: '02',
    title: 'Sample & packaging design',
    summary: 'Our R&D and in-house packaging design team prepares tasting samples, structural dielines and market-compliant artwork.',
    deliverable: 'Physical samples & packaging mockups',
    timing: '5–7 business days',
    image: assets.chocolateBalls,
    alt: 'Custom private-label packaging and tasting samples',
    icon: PackageCheck,
  },
  {
    num: '03',
    title: 'Specification & QC sign-off',
    summary: 'Final recipe, ingredient declaration, nutrition label, barcode, carton packing and laboratory QC criteria are confirmed in writing.',
    deliverable: 'Signed spec sheet & QC checklist',
    timing: 'Confirmed before run',
    image: assets.qcLab,
    alt: 'In-house food safety laboratory specification verification',
    icon: FlaskConical,
  },
  {
    num: '04',
    title: 'Cleanroom mass production',
    summary: 'Three dedicated workshops and automated lines execute your order under FDA and HACCP protocols with up to 100,000 cases/month capacity.',
    deliverable: 'Batch-tracked retail production',
    timing: 'Standard 15-day lead time',
    image: assets.cleanroom,
    alt: 'BOLECHANG cleanroom production and packaging workshop',
    icon: Factory,
  },
  {
    num: '05',
    title: 'Final inspection & container loading',
    summary: 'Finished cartons are palletized, inspected and loaded directly at our Jieyang factory with export customs documentation.',
    deliverable: 'Export docs & loaded container photos',
    timing: 'Direct port dispatch',
    image: assets.containerLoading,
    alt: 'Export shipping container loading at the BOLECHANG factory',
    icon: Ship,
  },
]

export function WorkflowShowcase({ title }: { title: string }) {
  const [active, setActive] = useState(0)
  const current = steps[active]

  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold sm:text-4xl">{title}</h2>
            <p className="mt-3 text-lg text-muted-foreground">
              Five structured stages from initial product brief to direct export container dispatch.
            </p>
          </div>
          <Button asChild variant="outline">
            <Link href="/oem-odm">
              Explore OEM / ODM capabilities
              <ArrowRight className="ml-2 size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive 5-step connected timeline */}
          <ol className="flex h-full flex-col justify-between gap-3 lg:col-span-6">
            {steps.map((s, idx) => {
              const Icon = s.icon
              const isSelected = idx === active
              return (
                <li key={s.num}>
                  <button
                    type="button"
                    onClick={() => setActive(idx)}
                    aria-current={isSelected ? 'step' : undefined}
                    className={cn(
                      'group flex w-full items-start gap-4 rounded-xl border p-4 text-left transition-[background-color,border-color,box-shadow] duration-200',
                      isSelected
                        ? 'border-primary bg-card shadow-sm'
                        : 'border-border/70 bg-background hover:border-primary/40 hover:bg-card/60',
                    )}
                  >
                    <span
                      className={cn(
                        'mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold tabular-nums transition-colors',
                        isSelected ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground/75 group-hover:bg-primary/10 group-hover:text-primary',
                      )}
                    >
                      {s.num}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className={cn('text-base font-semibold sm:text-lg', isSelected ? 'text-foreground' : 'text-foreground/85')}>
                          {s.title}
                        </h3>
                        <Icon className={cn('size-4 shrink-0', isSelected ? 'text-primary' : 'text-muted-foreground')} aria-hidden="true" />
                      </div>
                      <p className={cn('mt-1.5 text-sm leading-relaxed text-muted-foreground', isSelected ? 'block' : 'line-clamp-2')}>
                        {s.summary}
                      </p>
                      {isSelected && (
                        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-border/70 pt-2.5 text-xs font-medium text-foreground/80">
                          <span className="inline-flex items-center gap-1.5">
                            <CheckCircle2 className="size-3.5 text-safe" aria-hidden="true" />
                            {s.deliverable}
                          </span>
                          <span className="text-primary tabular-nums">{s.timing}</span>
                        </div>
                      )}
                    </div>
                  </button>
                </li>
              )
            })}
          </ol>

          {/* Right: Visual stage synced with active step, locked to left column height on desktop */}
          <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-ink text-ink-foreground lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-white lg:aspect-auto lg:min-h-[260px] lg:flex-1">
              <img
                key={current.image}
                src={current.image}
                alt={current.alt}
                className="size-full object-cover object-center lg:absolute lg:inset-0"
              />
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 text-sm text-ink-foreground/70 tabular-nums">
                <span>Stage {current.num} of 05</span>
                <span>{current.timing}</span>
              </div>
              <h3 className="mt-2 text-2xl font-bold">{current.title}</h3>
              <p className="mt-2 text-base text-ink-foreground/80">{current.summary}</p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-ink-foreground/15 pt-4">
                <span className="text-sm font-medium text-ink-foreground/90">Output: {current.deliverable}</span>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-foreground underline underline-offset-4 hover:text-primary"
                >
                  Start this stage
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
