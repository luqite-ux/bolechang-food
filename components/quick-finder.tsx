import Link from 'next/link'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { categories } from '@/lib/mock-data'

export function QuickFinder() {
  return (
    <section aria-label="Quick finder" className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 lg:flex-row lg:items-center lg:gap-8 lg:px-8">
        <form action="/products" method="get" role="search" className="flex flex-1 items-center gap-2">
          <label htmlFor="quick-finder-q" className="sr-only">
            Search by keyword or SKU
          </label>
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input
              id="quick-finder-q"
              name="q"
              type="search"
              placeholder="Search by keyword or SKU, for example BLC-150 or gummy"
              className="h-11 w-full rounded-md border border-input bg-background pl-9 pr-3 text-base placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-ring"
            />
          </div>
          <Button type="submit" size="lg">
            Find products
          </Button>
        </form>
        <nav aria-label="Jump to category" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="text-sm text-muted-foreground">Jump to</span>
          {categories.map((c) => (
            <Link key={c.slug} href={`/products?category=${c.slug}`} className="text-sm font-medium underline-offset-4 hover:text-primary hover:underline">
              {c.name}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  )
}
