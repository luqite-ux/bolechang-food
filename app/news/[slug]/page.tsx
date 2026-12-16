import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getArticleBySlug } from '@/lib/cms-data'
import { company } from '@/lib/mock-data'

export const revalidate = 60

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const { article } = await getArticleBySlug(slug)
  return article ? { title: article.title.slice(0, 52), description: article.excerpt.slice(0, 152) } : {}
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { article: post } = await getArticleBySlug(slug)
  if (!post) notFound()

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    datePublished: post.date,
    image: post.image,
    author: { '@type': 'Organization', name: company.legalName },
    publisher: { '@type': 'Organization', name: company.legalName },
  }

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 lg:px-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Link href="/news" className="text-sm font-medium text-primary underline-offset-4 hover:underline">
        Back to news
      </Link>
      <p className="mt-6 text-sm text-muted-foreground">
        <time dateTime={post.date}>{post.date}</time> &middot; {post.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-balance sm:text-4xl">{post.title}</h1>
      <img src={post.image} alt={post.title} width={960} height={540} className="mt-8 aspect-[16/9] w-full rounded-lg object-cover" />
      <div className="mt-8 space-y-5 text-lg leading-relaxed">
        {post.body.map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
    </article>
  )
}
