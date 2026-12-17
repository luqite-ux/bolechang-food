import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CheckCircle2, MapPin, Phone } from 'lucide-react'
import { ProductGallery } from '@/components/product-gallery'
import { AddToQuoteButton } from '@/components/add-to-quote-button'
import { PrintButton } from '@/components/print-button'
import { RfqForm } from '@/components/rfq-form'
import { ProductCard } from '@/components/product-card'
import { getProductBySlug } from '@/lib/cms-data'
import { company, productOrigin, standardLeadTime } from '@/lib/mock-data'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { product } = await getProductBySlug(slug)
  if (!product) return {}
  return {
    title: product.name.slice(0, 52),
    description: product.summary.slice(0, 152),
  }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { product: p, bundle } = await getProductBySlug(slug)
  if (!p) notFound()

  const category = bundle.categories.find((c) => c.slug === p.categorySlug)
  const related = bundle.products.filter((r) => r.categorySlug === p.categorySlug && r.slug !== p.slug).slice(0, 4)

  const rows: [string, string][] = [
    ['SKU / Barcode', p.sku],
    ['Category', category?.name ?? p.categorySlug],
    ['Net weight', p.netWeight],
    ['Packaging format', p.format],
    ['OEM / ODM', 'Available: private label and custom packaging'],
    ['Standard lead time', standardLeadTime],
    ['Facility compliance', 'U.S. FDA Registered (15999058106) & HACCP Certified'],
    ['Origin', productOrigin],
  ]

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: '/' },
          { '@type': 'ListItem', position: 2, name: 'Products', item: '/products' },
          { '@type': 'ListItem', position: 3, name: p.name },
        ],
      },
      {
        '@type': 'Product',
        name: p.name,
        sku: p.sku,
        image: p.images.map((im) => im.src),
        description: p.description,
        category: category?.name ?? p.categorySlug,
        brand: { '@type': 'Brand', name: company.brand },
        manufacturer: { '@type': 'Organization', name: company.legalName },
        additionalProperty: rows.map(([name, value]) => ({
          '@type': 'PropertyValue',
          name,
          value,
        })),
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />

      <div className="mx-auto max-w-7xl px-4 pt-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="text-sm text-muted-foreground">
          <Link href="/products" className="hover:text-primary">Products</Link>
          <span aria-hidden="true"> / </span>
          <Link href={`/products?category=${p.categorySlug}`} className="hover:text-primary">{category?.name}</Link>
        </nav>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 lg:grid-cols-2 lg:px-8">
        <ProductGallery images={p.images} />
        <div>
          <p className="text-sm text-muted-foreground tabular-nums">{p.sku}</p>
          <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{p.name}</h1>
          <p className="mt-4 text-lg text-muted-foreground">{p.description}</p>
          <ul className="mt-4 list-disc space-y-1 pl-5">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <AddToQuoteButton product={p} size="lg" />
            <PrintButton />
          </div>

          <table className="mt-8 w-full border-collapse text-left text-base">
            <caption className="mb-2 text-left text-lg font-semibold">Specification sheet</caption>
            <tbody>
              {rows.map(([k, v]) => (
                <tr key={k} className="border-t border-border">
                  <th scope="row" className="w-2/5 bg-card px-4 py-3 font-medium">{k}</th>
                  <td className="px-4 py-3">{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <section className="border-t border-border bg-card py-14 print:hidden">
        <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-4 lg:grid-cols-[5fr_7fr] lg:px-8">
          <div className="flex flex-col justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">Request a quote for this product</h2>
              <p className="mt-3 text-muted-foreground">
                Share your target market, packaging preference and estimated case volume. Our export team replies with sample availability and quotation details.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-foreground/90">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                  <span>Full OEM / ODM private-label packaging and in-house artwork support</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                  <span>Standard 15-day production lead time with 100,000 cases/month capacity</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                  <span>U.S. FDA registered (15999058106) and HACCP certified (002HACCP2500468)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-safe" aria-hidden="true" />
                  <span>Direct factory container loading with Jieyang Customs export filing</span>
                </li>
              </ul>
            </div>

            <div className="rounded-lg bg-ink p-5 text-ink-foreground">
              <p className="text-sm font-semibold">Direct factory contact</p>
              <p className="mt-3 flex items-center gap-2.5 text-sm">
                <Phone className="size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href={company.phoneHref} className="underline underline-offset-4 tabular-nums">
                  {company.phone}
                </a>
              </p>
              <p className="mt-2.5 flex items-start gap-2.5 text-sm text-ink-foreground/80">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>{company.address}</span>
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background p-6 sm:p-8">
            <RfqForm
              fixedProductSlug={p.slug}
              fixedProductLabel={`${p.name} (${p.sku})`}
              compact
              categories={bundle.categories}
              products={bundle.products}
            />
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-14 print:hidden">
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <h2 className="text-2xl font-bold">More in {category?.name}</h2>
            <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProductCard product={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  )
}
