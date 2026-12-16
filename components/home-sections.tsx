import Link from 'next/link'
import { ArrowRight, Factory, Globe2, Package, Palette, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/product-card'
import { ScrollRail } from '@/components/scroll-rail'
import { CertificationGrid } from '@/components/certification-grid'
import { ScrollReveal } from '@/components/scroll-reveal'
import {
  assets,
  categories as defaultCategories,
  company,
  products as defaultProducts,
  workflowSteps,
  type Category,
  type Product,
} from '@/lib/mock-data'

export function CategoryShowcase({
  categories = defaultCategories,
  products = defaultProducts,
}: {
  categories?: Category[]
  products?: Product[]
}) {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Four categories, one factory</h2>
          <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
            Choose a ready range or have us develop a new product for your market.
          </p>
        </ScrollReveal>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, idx) => {
            const count = products.filter((p) => p.categorySlug === c.slug).length
            return (
              <li key={c.slug}>
                <ScrollReveal delayMs={idx * 70} className="h-full">
                  <Link
                    href={`/products?category=${c.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-1 hover:border-primary hover:shadow-md"
                  >
                    <div className="bg-background">
                      <img
                        src={c.image}
                        alt={`${c.name} product range`}
                        loading="lazy"
                        width={400}
                        height={300}
                        className="aspect-[4/3] w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 flex-col gap-2 p-5">
                      <h3 className="text-lg font-semibold">{c.name}</h3>
                      <p className="text-sm text-muted-foreground">{c.description}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-2 text-sm font-medium text-primary tabular-nums">
                        {count} {count === 1 ? 'product' : 'products'}
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </ScrollReveal>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function FeaturedRail({ products = defaultProducts }: { products?: Product[] }) {
  const featured = products.filter((p) => p.featured).slice(0, 12)
  const list = featured.length > 0 ? featured : products.slice(0, 12)
  return (
    <section className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl font-bold sm:text-4xl">Featured products</h2>
            <Button asChild variant="outline">
              <Link href="/products">View all {products.length} products</Link>
            </Button>
          </div>
          <div className="mt-6">
            <ScrollRail label="Featured products">
              {list.map((p) => (
                <div key={p.slug}>
                  <ProductCard product={p} />
                </div>
              ))}
            </ScrollRail>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function WhyUsBento() {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Why buyers choose BOLECHANG</h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-5 lg:grid-cols-6 lg:grid-rows-2">
          <ScrollReveal className="lg:col-span-3 lg:row-span-2">
            <div className="relative h-full overflow-hidden rounded-lg bg-ink text-ink-foreground">
              <img
                src={assets.cleanroom}
                alt="Cleanroom production workshop"
                loading="lazy"
                width={900}
                height={675}
                className="absolute inset-0 size-full object-cover opacity-50"
              />
              <div className="relative flex h-full min-h-80 flex-col justify-end bg-gradient-to-t from-ink via-ink/60 to-transparent p-8">
                <Factory className="size-8" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-semibold">
                  {company.factoryArea} factory, {company.workshops} workshops
                </h3>
                <p className="mt-2 max-w-md text-ink-foreground/85">
                  Automated lines for gummies, chocolate, preserved fruit, crispy snacks and nuts under one roof in Jieyang.
                </p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={60} className="lg:col-span-3">
            <div className="h-full rounded-lg border border-border bg-card p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40">
              <Package className="size-7 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-xl font-semibold">Capacity for large retail programs</h3>
              <p className="mt-2 text-muted-foreground tabular-nums">
                {company.monthlyCapacity} per month, {company.dailyCapacity} per day, single orders up to {company.maxOrder}, with a standard {company.leadTime} lead time.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={110} className="lg:col-span-1 lg:col-start-4">
            <div className="h-full rounded-lg border border-border bg-card p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-safe/50">
              <ShieldCheck className="size-7 text-safe" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold">Verified food safety</h3>
              <p className="mt-2 text-sm text-muted-foreground">U.S. FDA registered and HACCP certified.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={160} className="lg:col-span-1">
            <div className="h-full rounded-lg border border-border bg-card p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40">
              <Palette className="size-7 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold">In-house design</h3>
              <p className="mt-2 text-sm text-muted-foreground">Custom retail packaging artwork and structures.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delayMs={210} className="lg:col-span-1">
            <div className="h-full rounded-lg border border-border bg-card p-6 transition-[border-color,transform] duration-200 hover:-translate-y-0.5 hover:border-primary/40">
              <Globe2 className="size-7 text-primary" aria-hidden="true" />
              <h3 className="mt-3 text-lg font-semibold">Proven export</h3>
              <p className="mt-2 text-sm text-muted-foreground tabular-nums">{company.markets.length} export markets served.</p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export function CertificationsSection() {
  return (
    <section className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Active certifications you can verify</h2>
            <Button asChild variant="outline">
              <Link href="/quality">Quality and certifications</Link>
            </Button>
          </div>
          <div className="mt-10">
            <CertificationGrid />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export function ProofGallery() {
  const photos = [
    { src: assets.factoryExterior, title: '30,000+ m² factory building', caption: 'Dongguang Yangxia Industrial Zone, Jieyang, Guangdong' },
    { src: assets.qcLab, title: 'In-house QC food safety lab', caption: 'Batch inspection prior to packaging and dispatch' },
    { src: assets.sialBooth, title: 'SIAL Shanghai exhibition', caption: 'Meeting retail chains and international importers' },
    { src: assets.containerLoading, title: 'Direct container export', caption: 'Palletized container loading for global shipments' },
  ]
  return (
    <section className="bg-ink py-16 text-ink-foreground lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">Inside our factory and export operations</h2>
            <Button asChild variant="secondary">
              <Link href="/about">About Guangdong Lvye Food</Link>
            </Button>
          </div>
        </ScrollReveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((p, idx) => (
            <ScrollReveal key={p.src} delayMs={idx * 70}>
              <figure className="overflow-hidden rounded-lg bg-ink-foreground/5">
                <img
                  src={p.src}
                  alt={p.title}
                  loading="lazy"
                  width={600}
                  height={450}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <figcaption className="p-4">
                  <p className="font-semibold">{p.title}</p>
                  <p className="mt-1 text-sm text-ink-foreground/75">{p.caption}</p>
                </figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WorkflowSection({ title }: { title: string }) {
  return (
    <section className="bg-background py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <ScrollReveal>
          <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">{title}</h2>
        </ScrollReveal>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workflowSteps.map((s, i) => (
            <li key={s.title}>
              <ScrollReveal delayMs={i * 70} className="h-full">
                <div className="h-full rounded-lg border border-border bg-card p-6">
                  <span className="font-display text-2xl font-bold tabular-nums text-primary">{i + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
                </div>
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export function InquiryCta() {
  return (
    <section className="border-t border-border bg-card py-16 lg:py-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 lg:flex-row lg:items-center lg:px-8">
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Ready for samples or an OEM quote?</h2>
          <p className="mt-2 max-w-xl text-lg text-muted-foreground">
            Share your target market, packaging format and volume. Standard orders ship in 15 days.
          </p>
        </div>
        <Button asChild size="lg" className="shrink-0">
          <Link href="/contact">
            Request a quote
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
