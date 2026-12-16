'use client'

import { useState } from 'react'
import { Maximize2, ShieldCheck } from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { certifications } from '@/lib/mock-data'

export function CertificationGrid({ detailed = false }: { detailed?: boolean }) {
  const [active, setActive] = useState<(typeof certifications)[number] | null>(null)

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {certifications.map((c) => (
          <li key={c.id} className="flex flex-col overflow-hidden rounded-lg border border-border bg-background">
            <button
              type="button"
              onClick={() => setActive(c)}
              className="group relative block bg-card p-3 text-left focus-visible:outline-2 focus-visible:outline-ring"
              aria-label={`View ${c.title} full size`}
            >
              <img src={c.image} alt={c.title} loading="lazy" className="h-auto w-full rounded-sm border border-border bg-background" />
              <span className="absolute bottom-5 right-5 flex items-center gap-1.5 rounded-md bg-ink px-2.5 py-1.5 text-sm text-ink-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                <Maximize2 className="size-4" /> View full size
              </span>
            </button>
            <div className="flex flex-1 flex-col gap-2 p-4">
              <h3 className="text-lg font-semibold leading-snug">{c.title}</h3>
              <p className="flex items-start gap-2 text-sm font-medium text-safe">
                <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span>
                  {c.number}
                  <br />
                  {c.validity}
                </span>
              </p>
              {detailed && <p className="text-sm text-muted-foreground">{c.description}</p>}
              <p className="text-sm text-muted-foreground">Issued by {c.issuer}</p>
            </div>
          </li>
        ))}
      </ul>

      <Dialog open={!!active} onOpenChange={(o) => !o && setActive(null)}>
        <DialogContent className="max-h-[92vh] max-w-4xl overflow-y-auto">
          <DialogTitle>{active?.title}</DialogTitle>
          <DialogDescription>
            {active?.number}. {active?.validity}.
          </DialogDescription>
          {active && <img src={active.image} alt={active.title} className="h-auto max-h-[75vh] w-full rounded-md object-contain" />}
        </DialogContent>
      </Dialog>
    </>
  )
}
