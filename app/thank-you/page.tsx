import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export const metadata: Metadata = {
  title: 'Inquiry received',
  description: 'Your request for quotation has been submitted to BOLECHANG.',
  robots: { index: false, follow: false },
}

export default async function ThankYouPage({ searchParams }: { searchParams: Promise<{ ref?: string }> }) {
  const { ref } = await searchParams
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center lg:px-8">
      <div className="mx-auto flex size-14 items-center justify-center rounded-full bg-safe/10 text-safe">
        <CheckCircle2 className="size-8" aria-hidden="true" />
      </div>
      <h1 className="mt-6 text-3xl font-bold sm:text-4xl">Thank you for your inquiry</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Our export team at Guangdong Lvye Food Technology Co., Ltd. has received your request and will respond with sample availability and quotation details.
      </p>
      {ref && (
        <p className="mt-4 text-base font-medium">
          Reference number: <span className="tabular-nums text-primary">{ref}</span>
        </p>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Button asChild size="lg">
          <Link href="/products">
            Continue browsing products
            <ArrowRight className="ml-2 size-4" aria-hidden="true" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
