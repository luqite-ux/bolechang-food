import Link from 'next/link'
import { getCategory, type Product } from '@/lib/mock-data'
import { AddToQuoteButton } from '@/components/add-to-quote-button'

export function ProductCard({ product }: { product: Product }) {
  const category = getCategory(product.categorySlug)
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
      <Link href={`/products/${product.slug}`} className="block overflow-hidden bg-white" aria-label={product.name}>
        <img
          src={product.image}
          alt={`${product.name} packaging`}
          loading="lazy"
          className="aspect-square w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-sm text-muted-foreground">
            {product.sku} &middot; {category?.name}
          </p>
          <h3 className="mt-1 text-lg font-semibold leading-snug">
            <Link href={`/products/${product.slug}`} className="hover:text-primary">
              {product.name}
            </Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            {product.netWeight} &middot; {product.format}
          </p>
        </div>
        <AddToQuoteButton product={product} size="sm" className="mt-auto w-full" />
      </div>
    </article>
  )
}
