import config from '@payload-config'
import { toNextJsHandler } from 'better-auth/next-js'
import { getPayloadAuth } from 'payload-auth/better-auth'

export const dynamic = 'force-dynamic'
export async function GET(request: Request) {
  const payload = await getPayloadAuth(config)
  return toNextJsHandler(payload.betterAuth).GET(request)
}
export async function POST(request: Request) {
  const payload = await getPayloadAuth(config)
  return toNextJsHandler(payload.betterAuth).POST(request)
}
