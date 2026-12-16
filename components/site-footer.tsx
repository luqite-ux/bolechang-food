import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import { assets, categories, company, mainNav } from '@/lib/mock-data'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground print:hidden">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr] lg:px-8">
        <div>
          <div className="inline-block rounded-md bg-background p-2">
            <img src={assets.logo} alt="BOLECHANG" className="h-8 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-foreground/75">
            {company.legalName} has developed, manufactured and exported snack food since {company.founded}.
          </p>
          <p className="mt-4 text-sm text-ink-foreground/75">
            U.S. FDA Food Facility Registration No. 15999058106
            <br />
            HACCP (CQM / IQNET) No. 002HACCP2500468
          </p>
        </div>

        <nav aria-label="Footer pages">
          <h2 className="font-display text-base font-semibold">Company</h2>
          <ul className="mt-4 flex flex-col gap-2">
            {mainNav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="text-sm text-ink-foreground/75 hover:text-ink-foreground hover:underline">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer products">
          <h2 className="font-display text-base font-semibold">Products</h2>
          <ul className="mt-4 flex flex-col gap-2">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products?category=${c.slug}`}
                  className="text-sm text-ink-foreground/75 hover:text-ink-foreground hover:underline"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-base font-semibold">Factory and sales office</h2>
          <ul className="mt-4 flex flex-col gap-3 text-sm text-ink-foreground/75">
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <a href={company.phoneHref} className="hover:text-ink-foreground hover:underline">
                {company.phone}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>{company.address}</span>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <Link href="/contact" className="hover:text-ink-foreground hover:underline">
                Send a request for quotation
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/15">
        <p className="mx-auto max-w-7xl px-4 py-6 text-sm text-ink-foreground/75 lg:px-8">
          &copy; {new Date().getFullYear()} {company.legalName} All rights reserved. BOLECHANG is a brand of the company.
        </p>
      </div>
    </footer>
  )
}
