import { HeroCarousel } from '@/components/hero-carousel'
import { QuickFinder } from '@/components/quick-finder'
import { PartnersTicker } from '@/components/partners-ticker'
import {
  CategoryShowcase,
  CertificationsSection,
  FeaturedRail,
  InquiryCta,
  ProofGallery,
  WhyUsBento,
  WorkflowSection,
} from '@/components/home-sections'
import { getTenantCmsData } from '@/lib/cms-data'

export const revalidate = 60

export default async function HomePage() {
  const { categories, products } = await getTenantCmsData()
  return (
    <>
      <HeroCarousel />
      <QuickFinder />
      <PartnersTicker />
      <CategoryShowcase categories={categories} products={products} />
      <FeaturedRail products={products} />
      <WhyUsBento />
      <CertificationsSection />
      <ProofGallery />
      <WorkflowSection title="OEM/ODM workflow, from brief to loaded container" />
      <InquiryCta />
    </>
  )
}
