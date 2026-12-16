import crypto from 'node:crypto'

const TTL_MS = 5 * 60 * 1000
const consumedNonces = new Map<string, number>()

function getSecret(): string {
  return process.env.CAPTCHA_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || 'bolechang-food-captcha-hmac-v1'
}

function purgeExpired(now: number) {
  for (const [nonce, exp] of consumedNonces.entries()) {
    if (exp <= now) consumedNonces.delete(nonce)
  }
}

function signPayload(payloadB64: string): string {
  return crypto.createHmac('sha256', getSecret()).update(payloadB64).digest('base64url')
}

export function generateCaptcha(scope = 'contact_rfq') {
  const cleanScope = String(scope || 'contact_rfq').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 40) || 'contact_rfq'
  const code = String(crypto.randomInt(1000, 10000))
  const nonce = crypto.randomBytes(12).toString('base64url')
  const exp = Date.now() + TTL_MS
  const codeHash = crypto.createHash('sha256').update(`${cleanScope}:${nonce}:${code}`).digest('hex')
  const payloadB64 = Buffer.from(JSON.stringify({ s: cleanScope, n: nonce, e: exp, h: codeHash }), 'utf8').toString('base64url')
  const token = `${payloadB64}.${signPayload(payloadB64)}`

  // Render 4-digit distorted SVG image as data URI
  const chars = code.split('').map((d, i) => {
    const x = 18 + i * 26 + crypto.randomInt(-2, 3)
    const y = 30 + crypto.randomInt(-3, 4)
    const rot = crypto.randomInt(-14, 15)
    const fill = i % 2 === 0 ? '#1C1411' : '#9B2C17'
    return `<text x="${x}" y="${y}" font-family="Arial, sans-serif" font-size="25" font-weight="700" fill="${fill}" transform="rotate(${rot} ${x} ${y - 6})">${d}</text>`
  }).join('')

  const l1y1 = crypto.randomInt(6, 20)
  const l1y2 = crypto.randomInt(24, 40)
  const l2y1 = crypto.randomInt(24, 40)
  const l2y2 = crypto.randomInt(6, 20)

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="44" viewBox="0 0 132 44"><rect width="132" height="44" rx="6" fill="#F8F5F2"/><line x1="6" y1="${l1y1}" x2="126" y2="${l1y2}" stroke="#D5CBC4" stroke-width="1.5"/><line x1="6" y1="${l2y1}" x2="126" y2="${l2y2}" stroke="#D5CBC4" stroke-width="1.5"/>${chars}</svg>`
  const imageDataUrl = `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`

  return { token, imageDataUrl, expiresAt: exp, scope: cleanScope }
}

export function verifyAndConsumeCaptcha({
  token,
  code,
  expectedScope,
}: {
  token: string
  code: string
  expectedScope: string
}): { ok: boolean; error?: string } {
  const now = Date.now()
  purgeExpired(now)

  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return { ok: false, error: 'Verification token is missing. Please refresh the code.' }
  }
  const cleanCode = String(code || '').trim()
  if (!/^\d{4}$/.test(cleanCode)) {
    return { ok: false, error: 'Please enter the 4-digit verification code.' }
  }

  const [payloadB64, sig] = token.split('.')
  if (!payloadB64 || !sig) {
    return { ok: false, error: 'Invalid verification token.' }
  }
  const expectedSig = signPayload(payloadB64)
  const sigBuf = Buffer.from(sig)
  const expBuf = Buffer.from(expectedSig)
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return { ok: false, error: 'Verification token signature mismatch.' }
  }

  let parsed: { s: string; n: string; e: number; h: string }
  try {
    parsed = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'))
  } catch {
    return { ok: false, error: 'Malformed verification token.' }
  }

  if (parsed.e <= now) {
    return { ok: false, error: 'Verification code expired. Please refresh and try again.' }
  }
  if (parsed.s !== expectedScope) {
    return { ok: false, error: 'Verification scope mismatch. Please refresh the code.' }
  }
  if (consumedNonces.has(parsed.n)) {
    return { ok: false, error: 'Verification code has already been used. Please refresh.' }
  }

  // Atomic consumption before/upon check to prevent replay & concurrent race
  consumedNonces.set(parsed.n, parsed.e)

  const actualHash = crypto.createHash('sha256').update(`${parsed.s}:${parsed.n}:${cleanCode}`).digest('hex')
  if (actualHash !== parsed.h) {
    return { ok: false, error: 'The 4-digit verification code does not match. Please try again.' }
  }

  return { ok: true }
}
