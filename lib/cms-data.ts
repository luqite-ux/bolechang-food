import { createClient } from '@supabase/supabase-js'
import {
  assets,
  categories as fallbackCategories,
  certifications as fallbackCertifications,
  company as fallbackCompany,
  news as fallbackNews,
  products as fallbackProducts,
  type Category,
  type NewsPost,
  type Product,
} from '@/lib/mock-data'

export interface TenantCmsBundle {
  company: typeof fallbackCompany
  categories: Category[]
  products: Product[]
  articles: NewsPost[]
  certifications: typeof fallbackCertifications
  galleries: {
    factory: string[]
    logistics: string[]
    exhibitions: string[]
    team: string[]
  }
  logoUrl: string
  faviconUrl: string
}

function getSupabaseServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  const tenantId = process.env.NEXT_PUBLIC_TENANT_ID
  if (!url || !key || !tenantId) return null
  return { client: createClient(url, key, { auth: { persistSession: false } }), tenantId }
}

function parseWeightG(raw: unknown): number {
  const n = Number(String(raw ?? '').replace(/[^\d.]/g, ''))
  return Number.isFinite(n) && n > 0 ? Math.round(n) : 100
}

function mapProductRow(row: Record<string, any>): Product {
  const extra = (row.extra_data && typeof row.extra_data === 'object' ? row.extra_data : {}) as Record<string, any>
  const galleryUrls: string[] = Array.isArray(extra.gallery_urls) && extra.gallery_urls.length > 0
    ? extra.gallery_urls.filter((u: unknown) => typeof u === 'string' && u.length > 0)
    : row.image_url ? [String(row.image_url)] : []
  const nameEn = String(row.name_en || row.name_i18n?.en || row.name || 'Snack Product')
  const descEn = String(row.description_en || row.description_i18n?.en || row.overview_en || '')
  const weightG = parseWeightG(extra.weight_g)
  const format = String(extra.packaging_en || 'Sealed Retail Pouch')
  const features = Array.isArray(row.features_i18n?.en)
    ? row.features_i18n.en.map(String)
    : Array.isArray(row.features) ? row.features.map(String) : []

  return {
    slug: String(row.slug || row.id),
    sku: String(row.model || extra.barcode || `BLC-${extra.excel_row || row.sort_order || ''}`),
    name: nameEn,
    categorySlug: String(row.category_slug || 'confectionery-gummies'),
    netWeight: `${weightG} g`,
    weightG,
    format,
    summary: descEn.slice(0, 155),
    description: descEn,
    features,
    image: galleryUrls[0] || String(row.image_url || assets.chocolateGiftBox),
    images: galleryUrls.map((src, idx) => ({
      src,
      alt: idx === 0 ? `${nameEn} product packaging` : `${nameEn} detail view ${idx + 1}`,
    })),
    featured: Number(row.sort_order ?? 999) <= 12,
  }
}

export async function getTenantCmsData(): Promise<TenantCmsBundle> {
  const conn = getSupabaseServerClient()
  if (!conn) {
    return {
      company: fallbackCompany,
      categories: fallbackCategories,
      products: fallbackProducts,
      articles: fallbackNews,
      certifications: fallbackCertifications,
      galleries: {
        factory: [assets.cleanroom, assets.qcLab],
        logistics: [assets.factoryExterior, assets.containerLoading],
        exhibitions: [assets.sialBooth, assets.buyers],
        team: [assets.team],
      },
      logoUrl: assets.logo,
      faviconUrl: '/icon.png',
    }
  }

  const { client, tenantId } = conn
  const [tenantRes, catRes, prodRes, artRes] = await Promise.all([
    client.from('tenants').select('*').eq('id', tenantId).single(),
    client.from('product_categories').select('*').eq('tenant_id', tenantId).eq('is_active', true).order('sort_order', { ascending: true }),
    client.from('products').select('*').eq('tenant_id', tenantId).eq('is_active', true).order('sort_order', { ascending: true }),
    client.from('articles').select('*').eq('tenant_id', tenantId).eq('is_published', true).order('sort_order', { ascending: true }),
  ])

  const tenant = tenantRes.data || {}
  const extra = (tenant.extra_settings && typeof tenant.extra_settings === 'object' ? tenant.extra_settings : {}) as Record<string, any>

  const mappedProducts: Product[] = Array.isArray(prodRes.data) && prodRes.data.length > 0
    ? prodRes.data.map(mapProductRow)
    : fallbackProducts

  const catImageBySlug = new Map<string, string>()
  for (const p of mappedProducts) {
    if (!catImageBySlug.has(p.categorySlug) && p.image) {
      catImageBySlug.set(p.categorySlug, p.image)
    }
  }

  const mappedCategories: Category[] = Array.isArray(catRes.data) && catRes.data.length > 0
    ? catRes.data.map((c: Record<string, any>) => ({
        slug: String(c.slug),
        name: String(c.name_en || c.name_i18n?.en || c.name),
        description: String(c.description_en || c.description_i18n?.en || c.description || ''),
        image: catImageBySlug.get(String(c.slug)) || fallbackCategories.find((fc) => fc.slug === c.slug)?.image || assets.chocolateGiftBox,
      }))
    : fallbackCategories

  const mappedArticles: NewsPost[] = Array.isArray(artRes.data) && artRes.data.length > 0
    ? artRes.data.map((a: Record<string, any>) => {
        const rawHtml = String(a.content_en || a.content_i18n?.en || a.content || '')
        const paras = rawHtml
          .replace(/<\/p>/gi, '\n')
          .replace(/<[^>]+>/g, '')
          .split(/\n+/)
          .map((s) => s.trim())
          .filter(Boolean)
        return {
          slug: String(a.slug),
          title: String(a.title_en || a.title_i18n?.en || a.title),
          date: String(a.published_at || a.created_at || '2026-08-01').slice(0, 10),
          category: 'Company & Export',
          excerpt: String(a.excerpt_en || a.excerpt_i18n?.en || a.excerpt || ''),
          image: String(a.featured_image || assets.sialBooth),
          body: paras.length > 0 ? paras : [String(a.excerpt_en || '')],
        }
      })
    : fallbackNews

  const mappedCerts = Array.isArray(extra.certifications) && extra.certifications.length > 0
    ? extra.certifications.map((c: Record<string, any>) => ({
        id: String(c.id),
        name: String(c.title_en),
        issuer: String(c.id).includes('haccp') ? 'CQM / IQNET' : String(c.id).includes('customs') ? 'Jieyang Customs' : 'U.S. FDA',
        number: String(c.cert_no),
        validity: String(c.valid_until),
        holder: String(c.holder || 'Guangdong Lvye Food Technology Co., Ltd.'),
        image: String(c.image_url),
      }))
    : fallbackCertifications

  const mg = extra.media_galleries || {}
  const galleries = {
    factory: Array.isArray(mg.factory) && mg.factory.length ? mg.factory : [assets.cleanroom, assets.qcLab],
    logistics: Array.isArray(mg.logistics) && mg.logistics.length ? mg.logistics : [assets.factoryExterior, assets.containerLoading],
    exhibitions: Array.isArray(mg.exhibitions) && mg.exhibitions.length ? mg.exhibitions : [assets.sialBooth, assets.buyers],
    team: Array.isArray(mg.team) && mg.team.length ? mg.team : [assets.team],
  }

  const phone = String(tenant.contact_phone || fallbackCompany.phone)
  const address = String(tenant.contact_address_i18n?.en || fallbackCompany.address)

  return {
    company: {
      ...fallbackCompany,
      brand: String(tenant.name || fallbackCompany.brand),
      legalName: String(extra.legal_name_en || fallbackCompany.legalName),
      phone,
      phoneHref: `tel:${phone.replace(/[^+\d]/g, '')}`,
      address,
      markets: Array.isArray(extra.export_markets) && extra.export_markets.length ? extra.export_markets : fallbackCompany.markets,
    },
    categories: mappedCategories,
    products: mappedProducts,
    articles: mappedArticles,
    certifications: mappedCerts,
    galleries,
    logoUrl: String(tenant.logo_url || assets.logo),
    faviconUrl: String(tenant.favicon_url || '/icon.png'),
  }
}

export async function getProductBySlug(slug: string): Promise<{ product: Product | null; bundle: TenantCmsBundle }> {
  const bundle = await getTenantCmsData()
  return { product: bundle.products.find((p) => p.slug === slug) ?? null, bundle }
}

export async function getArticleBySlug(slug: string): Promise<{ article: NewsPost | null; bundle: TenantCmsBundle }> {
  const bundle = await getTenantCmsData()
  return { article: bundle.articles.find((a) => a.slug === slug) ?? null, bundle }
}
