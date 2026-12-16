'use client'

import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { weightBands, type Category, type Product } from '@/lib/mock-data'
import { ProductCard } from '@/components/product-card'
import { cn } from '@/lib/utils'

type State = {
  q: string
  category: string
  weights: string[]
  formats: string[]
}

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function FilterPanel({
  state,
  setState,
  idPrefix,
  categories,
  products,
  formats,
}: {
  state: State
  setState: (s: State) => void
  idPrefix: string
  categories: Category[]
  products: Product[]
  formats: string[]
}) {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h2 className="text-base font-semibold">Categories</h2>
        <ul className="mt-3 flex flex-col gap-1">
          <li>
            <button
              type="button"
              onClick={() => setState({ ...state, category: '' })}
              aria-pressed={state.category === ''}
              className={cn(
                'flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-accent',
                state.category === '' && 'bg-accent font-semibold text-primary',
              )}
            >
              <span>All products</span>
              <span className="tabular-nums">{products.length}</span>
            </button>
          </li>
          {categories.map((c) => {
            const n = products.filter((p) => p.categorySlug === c.slug).length
            const active = state.category === c.slug
            return (
              <li key={c.slug}>
                <button
                  type="button"
                  onClick={() => setState({ ...state, category: c.slug })}
                  aria-pressed={active}
                  className={cn(
                    'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors hover:bg-accent',
                    active && 'bg-accent font-semibold text-primary',
                  )}
                >
                  <span>{c.name}</span>
                  <span className="tabular-nums">{n}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>

      <fieldset>
        <legend className="text-base font-semibold">Net weight</legend>
        <div className="mt-3 flex flex-col gap-3">
          {weightBands.map((w) => (
            <div key={w.id} className="flex items-center gap-3">
              <Checkbox
                id={`${idPrefix}-w-${w.id}`}
                checked={state.weights.includes(w.id)}
                onCheckedChange={() => setState({ ...state, weights: toggle(state.weights, w.id) })}
              />
              <Label htmlFor={`${idPrefix}-w-${w.id}`} className="text-sm font-normal">
                {w.label}
              </Label>
            </div>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="text-base font-semibold">Packaging format</legend>
        <div className="mt-3 flex flex-col gap-3">
          {formats.map((f) => (
            <div key={f} className="flex items-center gap-3">
              <Checkbox
                id={`${idPrefix}-f-${f}`}
                checked={state.formats.includes(f)}
                onCheckedChange={() => setState({ ...state, formats: toggle(state.formats, f) })}
              />
              <Label htmlFor={`${idPrefix}-f-${f}`} className="text-sm font-normal">
                {f}
              </Label>
            </div>
          ))}
        </div>
      </fieldset>

      <Button variant="outline" onClick={() => setState({ q: '', category: '', weights: [], formats: [] })}>
        Reset filters
      </Button>
    </div>
  )
}

export function ProductExplorer({
  initialQuery = '',
  initialCategory = '',
  categories,
  products,
}: {
  initialQuery?: string
  initialCategory?: string
  categories: Category[]
  products: Product[]
}) {
  const [state, setState] = useState<State>({ q: initialQuery, category: initialCategory, weights: [], formats: [] })

  const formats = useMemo(
    () => Array.from(new Set(products.map((p) => p.format).filter(Boolean))).sort(),
    [products],
  )

  const results = useMemo(() => {
    const q = state.q.trim().toLowerCase()
    return products.filter((p) => {
      if (state.category && p.categorySlug !== state.category) return false
      if (state.formats.length && !state.formats.includes(p.format)) return false
      if (state.weights.length && !weightBands.some((w) => state.weights.includes(w.id) && w.test(p.weightG))) return false
      if (q && !`${p.name} ${p.sku} ${p.summary} ${p.format}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [state, products])

  const activeCategory = categories.find((c) => c.slug === state.category)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <FilterPanel
              state={state}
              setState={setState}
              idPrefix="desk"
              categories={categories}
              products={products}
              formats={formats}
            />
          </div>
        </aside>

        <div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
              <input
                type="search"
                value={state.q}
                onChange={(e) => setState({ ...state, q: e.target.value })}
                placeholder="Search by SKU, product name, or packaging..."
                aria-label="Search products"
                className="h-10 w-full rounded-md border border-input bg-background pr-3 pl-9 text-sm focus-visible:outline-2 focus-visible:outline-ring"
              />
            </div>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2 lg:hidden">
                  <SlidersHorizontal className="size-4" aria-hidden="true" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Filter products</SheetTitle>
                  <SheetDescription>Narrow down by category, net weight, or packaging format.</SheetDescription>
                </SheetHeader>
                <div className="mt-6">
                  <FilterPanel
                    state={state}
                    setState={setState}
                    idPrefix="mob"
                    categories={categories}
                    products={products}
                    formats={formats}
                  />
                </div>
              </SheetContent>
            </Sheet>
          </div>

          <div className="mt-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-4">
            <h2 className="text-xl font-semibold">{activeCategory ? activeCategory.name : 'All products'}</h2>
            <p className="text-sm text-muted-foreground tabular-nums">
              Showing {results.length} of {products.length} products
            </p>
          </div>

          {results.length === 0 ? (
            <div className="mt-10 rounded-lg border border-border bg-card p-10 text-center">
              <p className="text-lg font-medium">No matching products found.</p>
              <p className="mt-2 text-sm text-muted-foreground">Try clearing your filters or searching with a different keyword.</p>
              <Button variant="outline" className="mt-4" onClick={() => setState({ q: '', category: '', weights: [], formats: [] })}>
                Reset all filters
              </Button>
            </div>
          ) : (
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((p) => (
                <li key={p.slug}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
