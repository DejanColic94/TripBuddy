import type { BeforeSendEvent } from '@vercel/analytics'

export function sanitizeAnalyticsEvent(event: BeforeSendEvent): BeforeSendEvent | null {
  try {
    const url = new URL(event.url)

    // These routes contain private access or account recovery tokens.
    url.pathname = url.pathname
      .replace(/^\/(invite|guest|reset-password|verify-email)\/[^/]+\/?$/, '/$1/[token]')
      .replace(/^\/invites\/[^/]+\/accept\/?$/, '/invites/[token]/accept')
    // Redirect parameters can contain token-bearing URLs too.
    url.search = ''
    url.hash = ''

    return { ...event, url: url.toString() }
  } catch {
    return null
  }
}
