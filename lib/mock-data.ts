const R2 = 'https://pub-c7a22068052144a5805830c30d280128.r2.dev/bolechang-food'

export const assets = {
  logo: `${R2}/brand/bolechang-logo.png`,
  chocolateGiftBox: `${R2}/products/sku-181-6937882756135/01.webp`,
  chocolateBalls: `${R2}/products/sku-184-6937882754308/01.webp`,
  sialBooth: `${R2}/exhibitions/exhibitions-r34c07.webp`,
  containerLoading: `${R2}/logistics/logistics-r26c14.webp`,
  factoryExterior: `${R2}/logistics/logistics-r26c12.webp`,
  qcLab: `${R2}/factory/factory-r27c07.webp`,
  cleanroom: `${R2}/factory/factory-r26c09.webp`,
  buyers: `${R2}/exhibitions/exhibitions-r32c08.webp`,
  team: `${R2}/team/team-r26c03.webp`,
}

export const company = {
  brand: 'BOLECHANG',
  legalName: 'Guangdong Lvye Food Technology Co., Ltd.',
  founded: 2003,
  years: '23+',
  factoryArea: '30,000+ m²',
  workshops: 3,
  monthlyCapacity: '100,000 cases',
  dailyCapacity: '3,000 cases',
  maxOrder: '50,000 cases',
  leadTime: '15 days',
  phone: '+86-663-5355898',
  phoneHref: 'tel:+866635355898',
  address:
    'Dongguang Yangxia Industrial Zone, Fengjiang Town, Jiexi County, Jieyang, Guangdong, 515400, China',
  markets: ['USA', 'Thailand', 'Vietnam', 'Singapore', 'Malaysia', 'Mongolia', 'Russia'],
}

export const retailPartners = [
  '7-Eleven',
  'Big C',
  'OCE',
  'AEON',
  'Yonghui',
  'Meiyijia',
  'Xinjiayi',
  'LAMSON',
  'Zhao Yiming',
  'Haoxianglai',
]

export type Category = {
  slug: string
  name: string
  description: string
  image: string
}

export const categories: Category[] = [
  {
    slug: 'confectionery-gummies',
    name: 'Confectionery & Gummies',
    description: 'Fruit and yogurt gummies, filled gummies and chocolate gift formats.',
    image: `${R2}/products/sku-150-6937882760064/01.webp`,
  },
  {
    slug: 'preserved-dried-fruits',
    name: 'Preserved & Dried Fruits',
    description: 'Preserved plums and dried fruit in counter display boxes and pouches.',
    image: `${R2}/products/sku-155-6937882758047/01.webp`,
  },
  {
    slug: 'crispy-puffed-snacks',
    name: 'Crispy & Puffed Snacks',
    description: 'Crispy noodle snacks and puffed items for impulse and multipack lines.',
    image: `${R2}/products/sku-196-6937882747386/01.webp`,
  },
  {
    slug: 'roasted-nuts-seeds',
    name: 'Roasted Nuts & Seeds',
    description: 'Roasted cashews and nut snacks in stand-up pouches and jars.',
    image: `${R2}/products/sku-149-export/01.webp`,
  },
]

export type Product = {
  slug: string
  sku: string
  name: string
  categorySlug: string
  netWeight: string
  weightG: number
  format: string
  summary: string
  description: string
  features: string[]
  image: string
  images: { src: string; alt: string }[]
  featured: boolean
}

const origin = 'Jieyang, Guangdong, China'

function gallery(name: string, image: string) {
  return [
    { src: image, alt: `${name} packaging` },
    { src: assets.cleanroom, alt: 'Cleanroom production workshop where this range is packed' },
    { src: assets.containerLoading, alt: 'Export container loading at the BOLECHANG factory' },
  ]
}

function make(
  p: Omit<Product, 'images' | 'featured'> & { featured?: boolean },
): Product {
  return { ...p, featured: p.featured ?? true, images: gallery(p.name, p.image) }
}

export const products: Product[] = [
  make({
    slug: 'roasted-cashew-nuts-90g',
    sku: 'BLC-149',
    name: 'Roasted cashew nuts 90g',
    categorySlug: 'roasted-nuts-seeds',
    netWeight: '90 g',
    weightG: 90,
    format: 'Stand-up pouch',
    summary: 'Roasted whole cashews in a resealable export stand-up pouch.',
    description:
      'A grab-and-go nut snack sized for supermarket shelves and convenience channels. Packed on automated lines and available with your own pouch artwork, language panels and barcode.',
    features: ['Resealable stand-up pouch', 'Export-ready label panels', 'Private-label artwork supported'],
    image: `${R2}/products/sku-149-export/01.webp`,
  }),
  make({
    slug: 'yogurt-gummy-98g',
    sku: 'BLC-150',
    name: 'Yogurt gummy 98g',
    categorySlug: 'confectionery-gummies',
    netWeight: '98 g',
    weightG: 98,
    format: 'Stand-up pouch',
    summary: 'Soft yogurt-flavored gummies in a stand-up pouch.',
    description:
      'A soft-texture gummy built for family and kids shelves. Flavor, shape and color can be adjusted through our ODM development team.',
    features: ['Soft chewy texture', 'Custom shapes and flavors via ODM', 'Pouch or jar formats'],
    image: `${R2}/products/sku-150-6937882760064/01.webp`,
  }),
  make({
    slug: 'preserved-plum-display-box',
    sku: 'BLC-155',
    name: 'Preserved plum counter display box',
    categorySlug: 'preserved-dried-fruits',
    netWeight: '480 g per display box',
    weightG: 480,
    format: 'Counter display box',
    summary: 'Individually wrapped preserved plums in a retail counter display box.',
    description:
      'Designed for checkout counters and promotional stands. Each display box ships ready to place on shelf, with outer shipper cartons built for container loading.',
    features: ['Ready-to-display carton', 'Individually wrapped pieces', 'Custom box design service'],
    image: `${R2}/products/sku-155-6937882758047/01.webp`,
  }),
  make({
    slug: 'crispy-snack-noodle',
    sku: 'BLC-196',
    name: 'Crispy snack noodle',
    categorySlug: 'crispy-puffed-snacks',
    netWeight: '360 g per display box',
    weightG: 360,
    format: 'Counter display box',
    summary: 'Crunchy snack noodle in small packs inside a display box.',
    description:
      'A seasoned crunchy snack in small single-serve packs, boxed for impulse sales. Seasoning profiles can be tuned to your target market.',
    features: ['Single-serve inner packs', 'Seasoning tuned per market', 'Display box ready for shelf'],
    image: `${R2}/products/sku-196-6937882747386/01.webp`,
  }),
  make({
    slug: 'heart-chocolate-gift-box',
    sku: 'BLC-179',
    name: 'Heart chocolate gift box',
    categorySlug: 'confectionery-gummies',
    netWeight: '150 g',
    weightG: 150,
    format: 'Gift box',
    summary: 'Heart-shaped chocolate assortment in a presentation gift box.',
    description:
      'A seasonal and gifting item for promotional periods. Box structure, insert and print finish can be customized for your retail program.',
    features: ['Presentation gift box', 'Seasonal and gifting programs', 'Custom box structure'],
    image: `${R2}/products/sku-179-6937882756159/01.webp`,
  }),
  make({
    slug: 'juicy-filled-gummy',
    sku: 'BLC-189',
    name: 'Juicy filled gummy',
    categorySlug: 'confectionery-gummies',
    netWeight: '180 g',
    weightG: 180,
    format: 'Jar',
    summary: 'Gummies with a liquid fruit-style center, packed in a jar.',
    description:
      'A center-filled gummy with a juicy bite, packed in a clear jar for visibility on shelf. Jar size and label are open to private-label customization.',
    features: ['Center-filled texture', 'Clear jar for shelf visibility', 'Private-label label design'],
    image: `${R2}/products/sku-189-6937882757095/01.webp`,
  }),
  make({
    slug: 'chocolate-gift-box',
    sku: 'BLC-181',
    name: 'Chocolate gift box',
    categorySlug: 'confectionery-gummies',
    netWeight: '200 g',
    weightG: 200,
    format: 'Gift box',
    summary: 'Assorted chocolates in a rigid-style gift box.',
    description:
      'An assortment built for holiday and corporate gifting programs. Our packaging team can develop a box in your colors and language.',
    features: ['Assorted chocolate selection', 'Gift-grade carton', 'Corporate gifting programs'],
    image: assets.chocolateGiftBox,
  }),
  make({
    slug: 'premium-chocolate-balls',
    sku: 'BLC-184',
    name: 'Premium chocolate balls',
    categorySlug: 'confectionery-gummies',
    netWeight: '250 g',
    weightG: 250,
    format: 'Jar',
    summary: 'Bite-size chocolate balls in a jar for sharing and gifting.',
    description:
      'Bite-size chocolate balls in a reusable-style jar. Suited to sharing packs and retail gifting, with custom jar labels available.',
    features: ['Bite-size pieces', 'Sharing jar format', 'Custom jar label'],
    image: assets.chocolateBalls,
  }),
]

export const weightBands = [
  { id: 'under-100', label: 'Under 100 g', test: (g: number) => g < 100 },
  { id: '100-250', label: '100 g to 250 g', test: (g: number) => g >= 100 && g <= 250 },
  { id: 'over-250', label: 'Over 250 g', test: (g: number) => g > 250 },
]

export const formatOptions = ['Stand-up pouch', 'Counter display box', 'Gift box', 'Jar']

export const productOrigin = origin
export const standardLeadTime = 'Standard 15 days'

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function productsInCategory(slug: string) {
  return products.filter((p) => p.categorySlug === slug)
}

export const certifications = [
  {
    id: 'haccp',
    title: 'HACCP management system certificate',
    issuer: 'CQM / IQNET',
    number: 'IQNET No. 002HACCP2500468',
    validity: 'Valid through 2028-12-02',
    image: `${R2}/certs/haccp-cqm-certificate.webp`,
    description: 'Food safety management system certified by CQM and recognized through the IQNET network.',
  },
  {
    id: 'fda-certificate',
    title: 'U.S. FDA food facility registration certificate',
    issuer: 'U.S. Food and Drug Administration',
    number: 'Registration No. 15999058106',
    validity: 'Registration period 2025 to 2026',
    image: `${R2}/certs/fda-ffr-2025-2026-certificate.webp`,
    description: 'Registered food facility certificate for the 2025 to 2026 registration period.',
  },
  {
    id: 'fda-portal',
    title: 'U.S. FDA registration portal record',
    issuer: 'U.S. Food and Drug Administration',
    number: 'Registration No. 15999058106',
    validity: 'Active status',
    image: `${R2}/certs/fda-ffr-portal-record.webp`,
    description: 'Active registration record as shown in the FDA food facility registration portal.',
  },
  {
    id: 'customs',
    title: 'Importer / exporter customs filing',
    issuer: 'Jieyang Customs',
    number: 'Filing No. 2510',
    validity: 'Filed and active',
    image: `${R2}/certs/customs-importer-exporter-filing.webp`,
    description: 'Customs filing that authorizes direct export shipments from our Jieyang factory.',
  },
]

export const oemFormats = [
  {
    name: 'Counter display boxes',
    text: 'Ready-to-place retail boxes with printed outer shippers for checkout and promotional stands.',
    image: `${R2}/products/sku-155-6937882758047/01.webp`,
  },
  {
    name: 'Stand-up pouches',
    text: 'Resealable pouches with window, zipper and multi-language label options.',
    image: `${R2}/products/sku-149-export/01.webp`,
  },
  {
    name: 'Gift boxes',
    text: 'Presentation boxes and inserts for seasonal, festival and corporate programs.',
    image: assets.chocolateGiftBox,
  },
  {
    name: 'Jars',
    text: 'Clear and printed jars with custom labels for sharing and gifting packs.',
    image: assets.chocolateBalls,
  },
]

export const workflowSteps = [
  {
    title: 'Brief and category fit',
    text: 'Share your target market, format and positioning. We recommend recipes and formats from the current range.',
  },
  {
    title: 'Sample and packaging design',
    text: 'Our R&D and design team prepares samples and packaging artwork for your approval.',
  },
  {
    title: 'Specification sign-off',
    text: 'Recipe, label content, barcode and carton specification are confirmed in writing.',
  },
  {
    title: 'Production',
    text: 'Automated lines run your order in dedicated workshops, with a standard 15-day lead time.',
  },
  {
    title: 'Inspection and container loading',
    text: 'Final inspection, palletizing and container loading with documents for your destination market.',
  },
]

export const qcSteps = [
  { title: 'Incoming materials', text: 'Raw materials and packaging are checked on arrival and recorded by batch.' },
  { title: 'In-process control', text: 'Line checks cover weight, sealing and foreign-matter control at defined points.' },
  { title: 'Laboratory testing', text: 'Our QC laboratory tests samples from each production run before release.' },
  { title: 'Release and traceability', text: 'Each shipment is traceable to its production batch and inspection record.' },
]

export type NewsPost = {
  slug: string
  title: string
  date: string
  category: string
  excerpt: string
  image: string
  body: string[]
}

export const news: NewsPost[] = [
  {
    slug: 'sial-exhibition-booth',
    title: 'BOLECHANG meets international buyers at the SIAL exhibition',
    date: '2026-10-20',
    category: 'Exhibition',
    excerpt: 'Our team presented gummies, chocolate gift formats and private-label packaging to buyers from across the world.',
    image: assets.sialBooth,
    body: [
      'The BOLECHANG team exhibited at SIAL, one of the largest international food trade shows, presenting our confectionery, preserved fruit, crispy snack and roasted nut ranges.',
      'Visitors reviewed counter display boxes, stand-up pouches, gift boxes and jars, and discussed private-label projects with our OEM and ODM team.',
      'If you met us at the show or would like samples of the range we presented, send a request through our contact page and we will respond with a sample plan.',
    ],
  },
  {
    slug: 'container-loading-export',
    title: 'Export container loading from our Jieyang factory',
    date: '2026-09-08',
    category: 'Company',
    excerpt: 'A look at how palletized orders are inspected and loaded for overseas customers.',
    image: assets.containerLoading,
    body: [
      'Export orders leave our Jieyang factory palletized, inspected and documented for the destination market.',
      'With capacity of 100,000 cases per month and a single-order maximum of 50,000 cases, we load full containers for importers in Asia, North America and Eurasia.',
      'Our logistics team prepares the shipping documents that your customs broker needs, using our active Jieyang Customs importer and exporter filing.',
    ],
  },
  {
    slug: 'haccp-certificate-valid-2028',
    title: 'HACCP certificate confirmed through December 2028',
    date: '2026-06-15',
    category: 'Quality',
    excerpt: 'Our CQM / IQNET HACCP certificate remains valid through 2028-12-02 alongside active FDA registration.',
    image: assets.qcLab,
    body: [
      'Guangdong Lvye Food Technology Co., Ltd. holds a HACCP management system certificate issued by CQM and recognized through IQNET, number 002HACCP2500468, valid through 2028-12-02.',
      'Alongside HACCP, our facility maintains U.S. FDA Food Facility Registration number 15999058106.',
      'All certificates are displayed on our Quality & certifications page and available on request for your supplier approval file.',
    ],
  },
  {
    slug: 'new-private-label-formats',
    title: 'Private-label formats now open for display boxes and jars',
    date: '2026-03-02',
    category: 'Company',
    excerpt: 'Our packaging design team is taking new custom projects in counter display boxes, pouches, gift boxes and jars.',
    image: assets.chocolateGiftBox,
    body: [
      'Our in-house packaging design team is open for new private-label projects across counter display boxes, stand-up pouches, gift boxes and jars.',
      'Projects start with a short brief covering target market, format and positioning. We then prepare samples and artwork for approval.',
      'Contact us with your category and target market to start a quote list.',
    ],
  },
]

export function getPost(slug: string) {
  return news.find((n) => n.slug === slug)
}

export const mainNav = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/quality', label: 'Quality & certifications' },
  { href: '/oem-odm', label: 'OEM / ODM' },
  { href: '/about', label: 'About us' },
  { href: '/news', label: 'News' },
  { href: '/contact', label: 'Contact' },
]
