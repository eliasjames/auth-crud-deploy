import { describe, it, expect } from 'vitest'
import { setup, $fetch, fetch } from '@nuxt/test-utils/e2e'
import { fileURLToPath } from 'node:url'

describe('auth', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../..', import.meta.url)),
    dev: true,
  })

  it('renders login form on /login', async () => {
    const html = await $fetch('/login?subdomain=e2e-auth')
    expect(html).toContain('Sign in')
  })

  it('rejects login with wrong credentials', async () => {
    let status = 0
    try {
      await $fetch('/api/auth/login?subdomain=e2e-auth', {
        method: 'POST',
        body: { username: 'wrong', password: 'wrong' },
      })
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(401)
  })

  it('allows login with correct credentials', async () => {
    const data = await $fetch('/api/auth/login?subdomain=e2e-auth', {
      method: 'POST',
      body: { username: 'admin', password: 'password' },
    })
    expect(data).toMatchObject({ ok: true })
  })

  it('blocks /api/version without session', async () => {
    let status = 0
    try {
      await $fetch('/api/version?subdomain=e2e-auth')
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(401)
  })

  it('allows /api/version with valid session', async () => {
    let cookie = ''
    await $fetch('/api/auth/login?subdomain=e2e-auth', {
      method: 'POST',
      body: { username: 'admin', password: 'password' },
      onResponse({ response }) {
        cookie = response.headers.get('set-cookie') ?? ''
      },
    })

    const data = await $fetch<{ version: string }>('/api/version?subdomain=e2e-auth', {
      headers: { cookie },
    })
    expect(data).toHaveProperty('version')
    expect(typeof data.version).toBe('string')
  })

  it('redirects /dashboard to /login when not logged in', async () => {
    const res = await fetch('/dashboard?subdomain=e2e-auth', { redirect: 'manual' })
    expect([301, 302, 307, 308]).toContain(res.status)
    expect(res.headers.get('location')).toContain('/login')
  })

  it('renders OAuth buttons on /login', async () => {
    const html = await $fetch('/login?subdomain=e2e-auth')
    expect(html).toContain('Sign in with GitHub')
    expect(html).toContain('Sign in with Google')
  })
})
