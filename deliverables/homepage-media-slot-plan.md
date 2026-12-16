# Homepage Media Slot & B2B Conversion Plan — Guangdong Lvye Food Technology Co., Ltd. (BOLECHANG)

## 1. Customer & Buyer Context
- **Legal Entity (Confirmed via FDA/HACCP/ISO 22000 Certificates)**: Guangdong Lvye Food Technology Co., Ltd. (`广东绿野食品科技有限公司`)
- **Primary Brand / Storefront Name**: BOLECHANG (also operating `伯乐尝` / `贵族熊`)
- **Founded**: 2003 (23+ years in snack food R&D, manufacturing, and export)
- **Factory Scale**: 30,000+ m² facility, 3 dedicated production workshops, multiple automated & customized packaging lines
- **Capacity & Lead Time**: 100,000 cases/month, 3,000 cases/day, max single-order capacity 50,000 cases, standard 15-day lead time
- **OEM / ODM**: Full OEM & ODM private-label support with in-house packaging design team across multiple formats (pouches, display boxes, gift boxes, jars, stand-up bags)
- **Export Markets**: USA, Thailand, Vietnam, Singapore, Malaysia, Mongolia, Russia, and more
- **Retail & Chain Partners**: 7-Eleven, Big C, OCE, AEON, Yonghui, Meiyijia, Xinjiayi, LAMSON, Zhao Yiming, Haoxianglai
- **Verified Active Compliance**: U.S. FDA Food Facility Registration (`15999058106`), HACCP Management System Certificate (`002HACCP2500468`, valid to 2028-12-02), Jieyang Customs Importer/Exporter Filing (`2510号`)
- **Product Scope (Customer-Specified Batch: Excel Rows 149–199, 51 SKUs)**:
  1. `candy` — Confectionery & Gummies (33 SKUs: yogurt gummies, liquid tube candy, display-box novelty gummies, chocolate filled balls, popping candy, juicy filled gummies)
  2. `fruits-products` — Preserved & Dried Fruits (10 SKUs: display-box preserved plums, fig shreds, tangerine peel, Xinjiang green raisins, crispy banana chips)
  3. `puffed-food` — Crispy & Puffed Snacks (7 SKUs: bottled & bagged crispy dough snack noodles in spicy, Sichuan pepper, and original flavors)
  4. `nut-and-seed-food` — Roasted Nuts & Seeds (1 SKU: 90g export-grade roasted cashew nuts)
- **Official Contact**:
  - Tel: `+86-663-5355898` (`0663-5355898`)
  - Address: `Dongguang Yangxia Industrial Zone, Fengjiang Town, Jiexi County, Jieyang, Guangdong, 515400, China`
  - Sample/Dispatch Contact: Lin Yihong (`+86-137-5169-6933`)
  - Formal Domain / Email: Pending confirmation (temporary Vercel preview / production during pre-domain review)

## 2. Visual Direction & 5 B2B Guardrails (gemini-frontend-design + Peer Enterprise Architecture)
- **Visual Aesthetic**: Crisp gallery-white primary surface (`#FFFFFF` / `#FAFAFA`, strictly zero cold blue-gray background), anchored by rich **Deep Espresso/Cocoa Ink (`#1C1411`)** structural sections and **BOLECHANG Vermilion-Amber (`#C83E24` / `#E05A2B`)** as the deliberate primary brand accent drawn directly from the BOLECHANG mascot logo, balanced with warm botanical leaf green (`#2D5A3D`) for fruit/food-safety verification accents.
- **Typography**: 2-font pairing — expressive geometric display sans (`Plus Jakarta Sans`) + crisp body sans (`Inter`) with `tabular-nums` for capacity/spec metrics, strict 3-size body scale, sentence-case UI labels, zero eyebrow kickers or decorative chips.
- **5 Peer-Enterprise B2B Guardrails**:
  1. **Single-line Header + Structured Mega Menu + Global SKU/Keyword Search** + Quote Cart badge (`Add to Quote List`).
  2. **Full-Bleed Editorial Hero + Quick Finder Bar** immediately below hero for instant category & format discovery.
  3. **Parametric Product Center (`/products`)**: Desktop fixed left category tree with live counts + packaging/weight/category filters; mobile collapsible Filters drawer.
  4. **Multi-SKU RFQ Quote Cart**: No prices or checkout; buyers add multiple SKUs to Quote List drawer and submit merged BOM RFQ via `/contact` with 4-digit image CAPTCHA.
  5. **Engineering-Grade Product Detail Pages**: Immediate HTML `<table>` specification sheet, gallery lightbox, OEM/ODM packaging notes, Print/Save Spec Sheet, and direct inline/drawer RFQ with product context.

## 3. Reference Fit & Differentiation
- **Case Library Reference**: `eternrose-com-mv3tdnl5` (UKIQUEEN — consumer goods export manufacturer). Adopted: clear factory-direct positioning, structured OEM/ODM private-label capability framing, export market & compliance proof architecture. Differentiated: shifted from floral gift aesthetic to crisp high-contrast international food/confectionery wholesale architecture with pure-white product photography stage, dark cocoa-ink capability anchoring, and interactive multi-SKU Quote Cart.

## 4. Homepage Buyer Decision Coverage Matrix
| Buyer Question | Status | Verified Facts & Source | Homepage Slot | CTA / Inner Route |
|---|---|---|---|---|
| What do you sell / how to select | COVERED | 4 real categories, 51 SKUs (Excel Rows 149–199) | Hero + Quick Finder + Category Showcase + Featured Products Rail | `/products`, `/products?category=...` |
| Who is it for / applications | COVERED | Retail chains (7-Eleven, Big C, AEON, etc.), convenience stores, importers, private-label brands | Retail Partners Ticker + Packaging & Channel Formats | `/oem-odm`, `/products` |
| Why trust you | COVERED | Est. 2003, 30,000 m², 3 workshops, FDA `15999058106`, HACCP `002HACCP2500468`, Customs Filing, Lab QC, SIAL exhibitions | Why Us Bento + Manufacturing & QC Gallery + Certificates Carousel | `/about`, `/quality` |
| How to cooperate / deliver | COVERED | OEM/ODM packaging design, 100k cases/mo, 15-day lead time, container export loading | OEM/ODM Process & Export Logistics Section | `/oem-odm`, `/contact` |
| How to inquire | COVERED | Tel `+86-663-5355898`, Jieyang address, 4-required-field RFQ + Quote Cart | Direct Bottom RFQ CTA & Contact Footer | `/contact` |

## 5. Page Content Matrix (`page_content_matrix`)
- `/` (Home): Full-bleed Hero (3 slides with distinct `message_role`: 1. Confectionery & Snack OEM/ODM Manufacturer -> `/products`; 2. 30,000 m² FDA/HACCP Certified Factory -> `/quality`; 3. Global Retail Export & Custom Packaging -> `/oem-odm`), Quick Finder Bar, Retail Partners Ticker, 4-Category Showcase, Featured Products Horizontal Rail, Why Us Bento (5 panels), Quality & Certificates Carousel, Factory & Exhibition Proof, OEM/ODM Workflow, Bottom Inquiry CTA.
- `/products`: Parametric Finder with left category tree + search + weight/format filters + 51 real SKUs + `Add to Quote List`.
- `/products/[slug]`: Multi-image gallery with lightbox, HTML `<table>` specifications (SKU, Category, Net Weight, Packaging Format, OEM/ODM Availability, Lead Time, Origin), OEM packaging options, Print/Save Spec Sheet, direct product RFQ form with CAPTCHA, related products.
- `/about`: Company heritage since 2003, 30,000 m² facility, 3 workshops, export footprint (7+ countries), retail partners, team & SIAL / international exhibition gallery.
- `/quality`: Food safety lab QC photos, cleanroom production workflow, single-card showcase of all 4 active verified certificates (FDA FFR Portal, FDA 2025-2026 Certificate, HACCP CQM/IQNET, Jieyang Customs Filing) with lightbox zoom.
- `/oem-odm`: Private-label customization workflow, packaging formats (8-box counter displays, gift boxes, jars, pouches), capacity & 15-day lead time, container loading logistics photos.
- `/news`: Backend-driven articles & company exhibition updates (empty-state safe + real backend CRUD).
- `/contact`: Low-friction 4-required-field RFQ form (`Name`, `Business Email`, `Product Category / Product`, `Message`) + collapsible optional specs (`Company`, `Target Market`, `Order Quantity`, `Packaging Requirement`, `WhatsApp`) + Quote Cart BOM auto-fill + 4-digit image CAPTCHA + `/thank-you` redirect + verified phone & factory address.
- `/thank-you`: Post-RFQ confirmation (`noindex`, `Disallow: /thank-you/`).
