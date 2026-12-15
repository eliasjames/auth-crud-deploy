import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'
import { fileURLToPath } from 'node:url'

describe('subdomain', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../..', import.meta.url)),
    dev: true,
  })

  it('returns subdomain data via x-subdomain header', async () => {
    const data = await $fetch('/api/subdomain/current', {
      headers: { 'x-subdomain': 'alpha' },
    })
    expect(data).toMatchObject({ slug: 'alpha', name: 'Alpha Blog' })
  })

  it('returns subdomain data via subdomain query param', async () => {
    const data = await $fetch('/api/subdomain/current?subdomain=beta')
    expect(data).toMatchObject({ slug: 'beta', name: 'Beta Blog' })
  })

  it('x-subdomain header takes priority over subdomain query param', async () => {
    const data = await $fetch('/api/subdomain/current?subdomain=beta', {
      headers: { 'x-subdomain': 'alpha' },
    })
    expect(data).toMatchObject({ slug: 'alpha' })
  })

  it('returns cssVars when present', async () => {
    const data = await $fetch('/api/subdomain/current?subdomain=beta')
    expect((data as { cssVars: string }).cssVars).toContain('--primary')
  })

  it('returns 404 for unknown slug via header', async () => {
    let status = 0
    try {
      await $fetch('/api/subdomain/current', {
        headers: { 'x-subdomain': 'does-not-exist' },
      })
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(404)
  })

  it('falls back to the primary subdomain when no slug is provided', async () => {
    const data = await $fetch('/api/subdomain/current', {
      headers: { host: 'localhost' },
    })
    expect(data).toMatchObject({ slug: 'alpha', isPrimary: true })
  })

  it('returns 404 for unknown slug via query param', async () => {
    let status = 0
    try {
      await $fetch('/api/subdomain/current?subdomain=does-not-exist')
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(404)
  })
})
