import { describe, expect, it } from 'vitest'
import { sanitizeAnalyticsEvent } from './analytics'

describe('analytics URL privacy', () => {
  it.each([
    ['/invite/private-token', '/invite/[token]'],
    ['/invites/private-token/accept/', '/invites/[token]/accept'],
    ['/guest/private-token/', '/guest/[token]'],
    ['/reset-password/private-token', '/reset-password/[token]'],
    ['/verify-email/private-token', '/verify-email/[token]'],
    ['/invite/encoded%2Ftoken', '/invite/[token]'],
  ])('masks tokens in %s', (path, expectedPath) => {
    expect(sanitizeAnalyticsEvent({
      type: 'pageview',
      url: `https://planwithtripbuddy.com${path}`,
    })).toEqual({
      type: 'pageview',
      url: `https://planwithtripbuddy.com${expectedPath}`,
    })
  })

  it('removes query strings and fragments, including nested redirect tokens', () => {
    expect(sanitizeAnalyticsEvent({
      type: 'pageview',
      url: 'https://planwithtripbuddy.com/?redirect=%2Finvite%2Fsecret&email=private@example.com#secret',
    })?.url).toBe('https://planwithtripbuddy.com/')
  })

  it('keeps ordinary page paths', () => {
    expect(sanitizeAnalyticsEvent({
      type: 'pageview',
      url: 'https://planwithtripbuddy.com/',
    })?.url).toBe('https://planwithtripbuddy.com/')
  })

  it('drops malformed URLs', () => {
    expect(sanitizeAnalyticsEvent({ type: 'pageview', url: 'invalid-url' })).toBeNull()
  })
})
