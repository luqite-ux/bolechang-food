'use client'

import { Check, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useQuote } from '@/lib/quote-context'
import type { Product } from '@/lib/mock-data'

export function AddToQuoteButton({
  product,
  size = 'default',
  className,
}: {
  product: Product
  size?: 'default' | 'sm' | 'lg'
  className?: string
}) {
  const { has, toggle } = useQuote()
  const added = has(product.slug)

  return (
    <Button
      type="button"
      size={size}
      variant={added ? 'secondary' : 'default'}
      aria-pressed={added}
      className={className}
      onClick={() =>
        toggle({
          slug: product.slug,
          sku: product.sku,
          name: product.name,
          image: product.image,
          netWeight: product.netWeight,
        })
      }
    >
      {added ? <Check className="size-4" /> : <Plus className="size-4" />}
      {added ? 'In quote list' : 'Add to quote list'}
    </Button>
  )
}
