import type { Metadata } from 'next'
import Link from 'next/link'
import { PageIntro } from '@/components/page-intro'
import { getTenantCmsData } from '@/lib/cms-data'

export const revalidate = 60

export const metadata: Metadata = {
  title: 'News',
  description: 'Company, quality and international exhibition updates from BOLECHANG.',
}

export default async function NewsPage() {
  const { articles } = await getTenantCmsData()
  return (
    <>
      <PageIntro title="News">Company, quality and exhibition updates.</PageIntro>
      <ul className="mx-auto grid max-w-7xl gap-6 px-4 py-12 md:grid-cols-2 lg:px-8">
        {articles.map((n) => (
          <li key={n.slug}>
            <Link href={`/news/${n.slug}`} className="group block overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary">
              <img src={n.image} alt={n.title} loading="lazy" width={800} height={450} className="aspect-[16/9] w-full object-cover" />
              <div className="p-5">
                <p className="text-sm text-muted-foreground">
                  <time dateTime={n.date}>{n.date}</time> &middot; {n.category}
                </p>
                <h2 className="mt-2 text-xl font-semibold group-hover:text-primary">{n.title}</h2>
                <p className="mt-2 text-muted-foreground">{n.excerpt}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
