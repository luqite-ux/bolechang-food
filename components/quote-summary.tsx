'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuote } from '@/lib/quote-context'

export function QuoteSummary() {
  const { items, remove } = useQuote()

  return (
    <section aria-labelledby="bom-heading" className="rounded-lg border border-border bg-card p-5">
      <h2 id="bom-heading" className="text-xl font-semibold">
        Your quote list ({items.length})
      </h2>
      {items.length === 0 ? (
        <p className="mt-3 text-sm text-muted-foreground">
          No SKUs added yet. You can send a general inquiry, or{' '}
          <Link href="/products" className="font-medium text-primary underline underline-offset-4">
            add products to your list
          </Link>{' '}
          first.
        </p>
      ) : (
        <ul className="mt-4 divide-y divide-border">
          {items.map((item) => (
            <li key={item.slug} className="flex items-center gap-3 py-3">
              <img src={item.image} alt="" className="size-12 rounded-md bg-background object-contain" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-base font-medium">{item.name}</p>
                <p className="text-sm text-muted-foreground">
                  {item.sku} &middot; {item.netWeight}
                </p>
              </div>
              <Button variant="ghost" size="icon" onClick={() => remove(item.slug)} aria-label={`Remove ${item.name}`}>
                <X className="size-4" />
              </Button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
