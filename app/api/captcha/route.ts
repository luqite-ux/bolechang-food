import { NextResponse } from 'next/server'
import { generateCaptcha } from '@/lib/captcha'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const scope = searchParams.get('scope') || 'contact_rfq'
  const challenge = generateCaptcha(scope)
  return NextResponse.json(challenge, {
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  })
}
