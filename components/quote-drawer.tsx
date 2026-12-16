'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { useQuote } from '@/lib/quote-context'

export function QuoteDrawer() {
  const { items, open, setOpen, remove, clear, count } = useQuote()

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="right" className="flex w-full flex-col sm:max-w-md">
        <SheetHeader>
          <SheetTitle className="text-xl">Quote list ({count})</SheetTitle>
          <SheetDescription>Add several SKUs and send them in one inquiry. No prices or payment are involved.</SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-4">
          {items.length === 0 ? (
            <div className="rounded-lg border border-dashed border-border bg-card p-6 text-center">
              <p className="font-medium">Your quote list is empty</p>
              <p className="mt-1 text-sm text-muted-foreground">Use &quot;Add to quote list&quot; on any product.</p>
              <Button asChild variant="outline" className="mt-4" onClick={() => setOpen(false)}>
                <Link href="/products">Browse products</Link>
              </Button>
            </div>
          ) : (
            <ul className="flex flex-col gap-3">
              {items.map((item) => (
                <li key={item.slug} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
                  <img src={item.image} alt="" className="size-16 shrink-0 rounded-md bg-background object-contain" />
                  <div className="min-w-0 flex-1">
                    <Link href={`/products/${item.slug}`} onClick={() => setOpen(false)} className="block truncate font-medium hover:text-primary">
                      {item.name}
                    </Link>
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
        </div>

        <SheetFooter>
          <Button asChild disabled={items.length === 0} onClick={() => setOpen(false)}>
            <Link href="/contact">Request quote for {count} {count === 1 ? 'item' : 'items'}</Link>
          </Button>
          {items.length > 0 && (
            <Button variant="ghost" onClick={clear}>
              Clear list
            </Button>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
