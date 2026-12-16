'use client'

import { useRouter } from 'next/navigation'
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from '@/components/ui/command'
import { categories, mainNav, news, products } from '@/lib/mock-data'

export function GlobalSearch({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const router = useRouter()
  const go = (href: string) => {
    onOpenChange(false)
    router.push(href)
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange} title="Search" description="Search products, categories and pages">
      <CommandInput placeholder="Search products, SKU, categories or pages" />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="Products">
          {products.map((p) => (
            <CommandItem key={p.slug} value={`${p.name} ${p.sku}`} onSelect={() => go(`/products/${p.slug}`)}>
              <span className="flex-1">{p.name}</span>
              <span className="text-sm text-muted-foreground">{p.sku}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Categories">
          {categories.map((c) => (
            <CommandItem key={c.slug} value={c.name} onSelect={() => go(`/products?category=${c.slug}`)}>
              {c.name}
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Pages">
          {mainNav.map((n) => (
            <CommandItem key={n.href} value={`page ${n.label}`} onSelect={() => go(n.href)}>
              {n.label}
            </CommandItem>
          ))}
          {news.map((n) => (
            <CommandItem key={n.slug} value={`news ${n.title}`} onSelect={() => go(`/news/${n.slug}`)}>
              {n.title}
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
