import type { Metadata } from 'next'
import { PageIntro } from '@/components/page-intro'
import { ProductExplorer } from '@/components/product-explorer'
import { getTenantCmsData } from '@/lib/cms-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'Product center',
  description: 'Browse BOLECHANG confectionery, preserved fruit, crispy snacks and roasted nuts. Build a multi-SKU quote list.',
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>
}) {
  const [{ q, category }, { categories, products }] = await Promise.all([
    searchParams,
    getTenantCmsData(),
  ])
  return (
    <>
      <PageIntro title="Product center">
        Filter by category, net weight and packaging format, then add SKUs to your multi-item quote list.
      </PageIntro>
      <ProductExplorer
        key={`${q ?? ''}-${category ?? ''}`}
        initialQuery={q ?? ''}
        initialCategory={category ?? ''}
        categories={categories}
        products={products}
      />
    </>
  )
}
