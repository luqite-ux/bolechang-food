'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

export type QuoteItem = {
  slug: string
  sku: string
  name: string
  image: string
  netWeight: string
}

type QuoteContextValue = {
  items: QuoteItem[]
  count: number
  open: boolean
  setOpen: (open: boolean) => void
  has: (slug: string) => boolean
  add: (item: QuoteItem) => void
  remove: (slug: string) => void
  toggle: (item: QuoteItem) => void
  clear: () => void
}

const QuoteContext = createContext<QuoteContextValue | null>(null)

export function QuoteProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([])
  const [open, setOpen] = useState(false)

  const add = useCallback((item: QuoteItem) => {
    setItems((prev) => (prev.some((p) => p.slug === item.slug) ? prev : [...prev, item]))
  }, [])
  const remove = useCallback((slug: string) => {
    setItems((prev) => prev.filter((p) => p.slug !== slug))
  }, [])
  const toggle = useCallback((item: QuoteItem) => {
    setItems((prev) =>
      prev.some((p) => p.slug === item.slug) ? prev.filter((p) => p.slug !== item.slug) : [...prev, item],
    )
  }, [])
  const clear = useCallback(() => setItems([]), [])

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      count: items.length,
      open,
      setOpen,
      has: (slug) => items.some((i) => i.slug === slug),
      add,
      remove,
      toggle,
      clear,
    }),
    [items, open, add, remove, toggle, clear],
  )

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>
}

export function useQuote() {
  const ctx = useContext(QuoteContext)
  if (!ctx) throw new Error('useQuote must be used within QuoteProvider')
  return ctx
}
