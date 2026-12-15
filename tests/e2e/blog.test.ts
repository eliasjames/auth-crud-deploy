import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'
import { fileURLToPath } from 'node:url'

describe('blog', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../..', import.meta.url)),
    dev: true,
  })

  it('renders /blog and lists published posts', async () => {
    const html = await $fetch('/blog?subdomain=e2e-blog')
    expect(html).toContain('E2E Published Post')
    expect(html).not.toContain('E2E Future Post')
  })

  it('renders a published post detail page', async () => {
    const html = await $fetch('/blog/e2e-published-post?subdomain=e2e-blog')
    expect(html).toContain('E2E Published Post')
    expect(html).toContain('This post is live.')
  })

  it('returns 404 for a future-dated post', async () => {
    let status = 0
    try {
      await $fetch('/api/blog/e2e-future-post?subdomain=e2e-blog')
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(404)
  })

  it('returns 404 for a non-existent slug', async () => {
    let status = 0
    try {
      await $fetch('/api/blog/does-not-exist?subdomain=e2e-blog')
    } catch (e: unknown) {
      status = (e as { statusCode?: number }).statusCode ?? 0
    }
    expect(status).toBe(404)
  })
})
