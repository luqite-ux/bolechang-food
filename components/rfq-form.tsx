'use client'

import { useCallback, useEffect, useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronDown, RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import {
  categories as defaultCategories,
  formatOptions,
  products as defaultProducts,
  type Category,
  type Product,
} from '@/lib/mock-data'
import { useQuote } from '@/lib/quote-context'

const selectClass =
  'h-10 w-full rounded-md border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-ring'

export function RfqForm({
  initialSelection = '',
  fixedProductSlug,
  fixedProductLabel,
  compact = false,
  categories = defaultCategories,
  products = defaultProducts,
}: {
  initialSelection?: string
  fixedProductSlug?: string
  fixedProductLabel?: string
  compact?: boolean
  categories?: Category[]
  products?: Product[]
}) {
  const router = useRouter()
  const { items, clear } = useQuote()
  const [selection, setSelection] = useState(fixedProductSlug ?? initialSelection)
  const [captchaToken, setCaptchaToken] = useState('')
  const [captchaImg, setCaptchaImg] = useState('')
  const [captchaLoading, setCaptchaLoading] = useState(true)
  const [codeInput, setCodeInput] = useState('')
  const [error, setError] = useState('')
  const [pending, startTransition] = useTransition()
  const [optionalOpen, setOptionalOpen] = useState(false)

  const captchaScope = fixedProductSlug ? 'product_rfq' : 'contact_rfq'

  const loadCaptcha = useCallback(async () => {
    setCaptchaLoading(true)
    try {
      const res = await fetch(`/api/captcha?scope=${encodeURIComponent(captchaScope)}`, { cache: 'no-store' })
      if (!res.ok) throw new Error('Unable to load verification code.')
      const data = await res.json()
      setCaptchaToken(data.token || '')
      setCaptchaImg(data.imageDataUrl || '')
    } catch {
      setError('Unable to load verification code. Please click refresh to try again.')
    } finally {
      setCaptchaLoading(false)
    }
  }, [captchaScope])

  useEffect(() => {
    loadCaptcha()
  }, [loadCaptcha])

  const effective = selection || (items.length > 0 && !fixedProductSlug ? 'quote-list' : '')

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setError('')
    const form = new FormData(e.currentTarget)
    const get = (k: string) => String(form.get(k) ?? '')

    const productLabel = fixedProductLabel
      ? fixedProductLabel
      : effective === 'quote-list'
        ? `Quote list (${items.length} items)`
        : (products.find((p) => p.slug === effective)?.name ??
          categories.find((c) => c.slug === effective)?.name ??
          effective)

    const productItem = products.find((p) => p.slug === effective)
    const payloadItems =
      effective === 'quote-list'
        ? items.map((i) => ({ sku: i.sku, name: i.name }))
        : productItem
          ? [{ sku: productItem.sku, name: productItem.name }]
          : []

    startTransition(async () => {
      try {
        const res = await fetch('/api/inquiries', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: get('name'),
            email: get('email'),
            product: productLabel,
            message: get('message'),
            company: get('company'),
            targetMarket: get('targetMarket'),
            quantity: get('quantity'),
            packaging: get('packaging'),
            whatsapp: get('whatsapp'),
            items: payloadItems,
            captchaToken,
            captchaCode: codeInput,
            captchaScope,
          }),
        })
        const data = await res.json()
        if (res.ok && data.ok) {
          if (effective === 'quote-list') clear()
          if (typeof window !== 'undefined' && typeof (window as any).gtag === 'function') {
            ;(window as any).gtag('event', 'generate_lead', { event_category: 'rfq', scope: captchaScope })
          }
          router.push(`/thank-you?ref=${encodeURIComponent(data.reference || '')}`)
        } else {
          setError(data.error || 'Submission failed. Please check your entries and try again.')
          setCodeInput('')
          loadCaptcha()
        }
      } catch {
        setError('Network error while submitting your inquiry. Please try again.')
        setCodeInput('')
        loadCaptcha()
      }
    })
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5" noValidate={false}>
      <div className={compact ? 'grid gap-5' : 'grid gap-5 sm:grid-cols-2'}>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`name-${captchaScope}`}>Name</Label>
          <Input id={`name-${captchaScope}`} name="name" required autoComplete="name" maxLength={100} />
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor={`email-${captchaScope}`}>Business email</Label>
          <Input id={`email-${captchaScope}`} name="email" type="email" required autoComplete="email" maxLength={254} />
        </div>
      </div>

      {!fixedProductSlug && (
        <div className="flex flex-col gap-2">
          <Label htmlFor="product">Product category or product</Label>
          <select id="product" required value={effective} onChange={(e) => setSelection(e.target.value)} className={selectClass}>
            <option value="" disabled>
              Select a category or product
            </option>
            {items.length > 0 && <option value="quote-list">My quote list ({items.length} items)</option>}
            <optgroup label="Categories">
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </optgroup>
            <optgroup label="Products">
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.name} ({p.sku})
                </option>
              ))}
            </optgroup>
          </select>
        </div>
      )}

      <div className="flex flex-col gap-2">
        <Label htmlFor={`message-${captchaScope}`}>Message</Label>
        <Textarea
          id={`message-${captchaScope}`}
          name="message"
          required
          minLength={5}
          maxLength={2000}
          rows={compact ? 4 : 5}
          placeholder="Tell us about your market, target volume and any packaging requirements."
        />
      </div>

      {!compact && (
        <Collapsible open={optionalOpen} onOpenChange={setOptionalOpen}>
          <CollapsibleTrigger asChild>
            <Button type="button" variant="ghost" className="-ml-3 gap-2">
              Optional project specifications
              <ChevronDown className={`size-4 transition-transform ${optionalOpen ? 'rotate-180' : ''}`} />
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="mt-3 grid gap-5 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="company">Company</Label>
              <Input id="company" name="company" autoComplete="organization" maxLength={200} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="targetMarket">Target market</Label>
              <Input id="targetMarket" name="targetMarket" maxLength={200} />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="quantity">Order quantity (cases)</Label>
              <Input id="quantity" name="quantity" maxLength={100} inputMode="numeric" />
            </div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="packaging">Packaging format</Label>
              <select id="packaging" name="packaging" defaultValue="" className={selectClass}>
                <option value="">No preference</option>
                {formatOptions.map((f) => (
                  <option key={f} value={f}>
                    {f}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2 sm:col-span-2">
              <Label htmlFor="whatsapp">WhatsApp number</Label>
              <Input id="whatsapp" name="whatsapp" type="tel" autoComplete="tel" maxLength={40} />
            </div>
          </CollapsibleContent>
        </Collapsible>
      )}

      <div className="flex flex-col gap-2">
        <Label htmlFor={`captcha-${captchaScope}`}>Enter the 4-digit verification code</Label>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex h-[44px] w-[132px] items-center justify-center overflow-hidden rounded-md border border-border bg-card">
            {captchaImg ? (
              <img
                src={captchaImg}
                alt="4-digit security verification code"
                width={132}
                height={44}
                className="h-[44px] w-[132px] select-none object-contain"
              />
            ) : (
              <span className="text-xs text-muted-foreground">{captchaLoading ? 'Loading...' : 'Unavailable'}</span>
            )}
          </div>
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={() => {
              setCodeInput('')
              loadCaptcha()
            }}
            aria-label="Refresh verification code"
          >
            <RefreshCw className="size-4" />
          </Button>
          <Input
            id={`captcha-${captchaScope}`}
            inputMode="numeric"
            autoComplete="off"
            maxLength={4}
            placeholder="4 digits"
            value={codeInput}
            onChange={(e) => setCodeInput(e.target.value.replace(/\D/g, ''))}
            className="w-28"
            required
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-destructive">
          {error}
        </p>
      )}

      <Button type="submit" size="lg" disabled={pending || !captchaToken} className="self-start">
        {pending ? 'Submitting...' : 'Submit RFQ'}
      </Button>
    </form>
  )
}
