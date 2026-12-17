import type { MetadataRoute } from 'next'
import { headers } from 'next/headers'
import { getTenantCmsData } from '@/lib/cms-data'

export const dynamic = 'force-dynamic'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const h = await headers()
  const host = (h.get('x-forwarded-host') || h.get('host') || 'bolechangfood.com').toLowerCase()
  const base = host.endsWith('.vercel.app') ? 'https://bolechangfood.com' : `https://${host}`
  const { products, articles } = await getTenantCmsData()
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = ['', '/products', '/quality', '/oem-odm', '/about', '/news', '/contact'].map((route) => ({
    url: `${base}${route}`,
    lastModified: now,
    changeFrequency: route === '' || route === '/products' ? 'weekly' : 'monthly',
    priority: route === '' ? 1 : route === '/products' ? 0.9 : 0.7,
  }))

  const productRoutes: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${base}/products/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.8,
  }))

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/news/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...productRoutes, ...articleRoutes]
}
