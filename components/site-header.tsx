'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ChevronDown, ClipboardList, Menu, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { assets, categories, mainNav, productsInCategory } from '@/lib/mock-data'
import { useQuote } from '@/lib/quote-context'
import { GlobalSearch } from '@/components/global-search'
import { QuoteDrawer } from '@/components/quote-drawer'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const pathname = usePathname()
  const { count, setOpen: setQuoteOpen } = useQuote()
  const [mega, setMega] = useState(false)
  const [search, setSearch] = useState(false)
  const [mobile, setMobile] = useState(false)
  const isHome = pathname === '/'

  useEffect(() => {
    setMega(false)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMega(false)
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearch((s) => !s)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href))

  return (
    <>
      <header
        className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur print:hidden"
        onMouseLeave={() => setMega(false)}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 lg:px-8">
          <Link href="/" className="flex shrink-0 items-center" aria-label="BOLECHANG home">
            <img src={assets.logo} alt="BOLECHANG" className="h-9 w-auto" />
          </Link>

          <nav aria-label="Primary" className="ml-4 hidden flex-1 items-center gap-1 lg:flex">
            {mainNav.map((item) =>
              item.href === '/products' ? (
                <div key={item.href} className="flex items-center" onMouseEnter={() => setMega(true)}>
                  <Link
                    href="/products"
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className={cn(
                      'rounded-md py-2 pl-3 text-sm font-medium transition-colors hover:text-primary',
                      isActive(item.href) ? 'text-primary' : 'text-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-expanded={mega}
                    aria-controls="mega-menu"
                    aria-label="Toggle products menu"
                    onClick={() => setMega((m) => !m)}
                    className="rounded-md px-1.5 py-2 hover:text-primary"
                  >
                    <ChevronDown className={cn('size-4 transition-transform', mega && 'rotate-180')} />
                  </button>
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? 'page' : undefined}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-colors hover:text-primary',
                    isActive(item.href) ? 'text-primary' : 'text-foreground',
                  )}
                  onMouseEnter={() => setMega(false)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setSearch(true)} className="gap-2">
              <Search className="size-4" />
              <span className="hidden sm:inline">Search</span>
              <span className="sr-only sm:hidden">Open search</span>
            </Button>
            <Button size="sm" onClick={() => setQuoteOpen(true)} className="gap-2" aria-label={`Open quote list, ${count} items`}>
              <ClipboardList className="size-4" />
              <span className="hidden sm:inline">Quote list</span>
              <span className="min-w-5 rounded-sm bg-primary-foreground px-1 text-center text-sm font-semibold text-primary">
                {count}
              </span>
            </Button>

            <Sheet open={mobile} onOpenChange={setMobile}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="lg:hidden" aria-label="Open menu">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-80 overflow-y-auto">
                <SheetHeader>
                  <SheetTitle>Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="flex flex-col gap-1 px-4 pb-6">
                  {mainNav.map((item) => (
                    <div key={item.href}>
                      <Link
                        href={item.href}
                        className={cn(
                          'block rounded-md px-3 py-3 text-base font-medium hover:bg-accent',
                          isActive(item.href) && 'text-primary',
                        )}
                      >
                        {item.label}
                      </Link>
                      {item.href === '/products' && (
                        <ul className="mb-2 ml-3 border-l border-border pl-3">
                          {categories.map((c) => (
                            <li key={c.slug}>
                              <Link
                                href={`/products?category=${c.slug}`}
                                className="block rounded-md px-3 py-2 text-sm text-muted-foreground hover:text-primary"
                              >
                                {c.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>

        {mega && (
          <div id="mega-menu" className="absolute inset-x-0 top-full border-b border-border bg-background shadow-lg">
            <div className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[repeat(4,1fr)_auto] lg:px-8">
              {categories.map((c) => (
                <div key={c.slug}>
                  <Link href={`/products?category=${c.slug}`} className="font-display text-base font-semibold hover:text-primary">
                    {c.name}
                  </Link>
                  <p className="mt-1 text-sm text-muted-foreground">{c.description}</p>
                  <ul className="mt-3 flex flex-col gap-1.5">
                    {productsInCategory(c.slug)
                      .slice(0, 3)
                      .map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}`} className="text-sm hover:text-primary hover:underline">
                            {p.name}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              ))}
              <div className="flex flex-col justify-between gap-4 border-l border-border pl-8">
                <p className="max-w-48 text-sm text-muted-foreground">Build a multi-SKU quote list and send one inquiry.</p>
                <Button asChild>
                  <Link href="/products">View all products</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </header>
      {!isHome && <div className="h-16 print:hidden" aria-hidden="true" />}
      <GlobalSearch open={search} onOpenChange={setSearch} />
      <QuoteDrawer />
    </>
  )
}
