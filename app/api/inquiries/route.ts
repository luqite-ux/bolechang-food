import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { verifyAndConsumeCaptcha } from '@/lib/captcha'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const product = String(body.product || '').trim()
    const message = String(body.message || '').trim()
    const company = String(body.company || '').trim()
    const targetMarket = String(body.targetMarket || '').trim()
    const quantity = String(body.quantity || '').trim()
    const packaging = String(body.packaging || '').trim()
    const whatsapp = String(body.whatsapp || '').trim()
    const captchaToken = String(body.captchaToken || '').trim()
    const captchaCode = String(body.captchaCode || '').trim()
    const captchaScope = String(body.captchaScope || 'contact_rfq').trim()
    const items = Array.isArray(body.items) ? body.items : []

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'Please provide your name and a valid business email.' }, { status: 400 })
    }
    if (!product || message.length < 5) {
      return NextResponse.json({ ok: false, error: 'Please select a product or category and enter your inquiry details.' }, { status: 400 })
    }

    const captchaCheck = verifyAndConsumeCaptcha({
      token: captchaToken,
      code: captchaCode,
      expectedScope: captchaScope,
    })
    if (!captchaCheck.ok) {
      return NextResponse.json({ ok: false, error: captchaCheck.error }, { status: 400 })
    }

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY
    const tenantId = process.env.NEXT_PUBLIC_TENANT_ID
    if (!url || !key || !tenantId) {
      return NextResponse.json({ ok: false, error: 'Inquiry service is temporarily unavailable.' }, { status: 500 })
    }

    const details = [
      message,
      '',
      `Product / Category: ${product}`,
      targetMarket ? `Target Market: ${targetMarket}` : '',
      quantity ? `Estimated Order Quantity: ${quantity} cases` : '',
      packaging ? `Packaging Format: ${packaging}` : '',
      items.length > 0 ? `Quote List Items: ${items.map((i: any) => `${i.name} (${i.sku})`).join('; ')}` : '',
    ].filter(Boolean).join('\n')

    const supabase = createClient(url, key, { auth: { persistSession: false } })
    const { data, error } = await supabase
      .from('inquiries')
      .insert({
        tenant_id: tenantId,
        name,
        email,
        phone: whatsapp || null,
        company: company || null,
        subject: `RFQ: ${product}`.slice(0, 180),
        message: details,
        status: 'new',
      })
      .select('id')
      .single()

    if (error) {
      return NextResponse.json({ ok: false, error: 'Unable to record your inquiry right now. Please try again.' }, { status: 500 })
    }

    const reference = `BLC-${String(data.id).slice(0, 8).toUpperCase()}`
    return NextResponse.json({ ok: true, reference, id: data.id })
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }
}
