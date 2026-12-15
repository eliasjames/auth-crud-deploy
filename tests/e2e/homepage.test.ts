import { describe, it, expect } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'
import { fileURLToPath } from 'node:url'

describe('home page', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../..', import.meta.url)),
    dev: true,
  })

  it('renders logo in header', async () => {
    const html = await $fetch('/?subdomain=e2e-home')
    expect(html).toContain('logo')
  })

  it('renders login link', async () => {
    const html = await $fetch('/?subdomain=e2e-home')
    expect(html).toContain('Login')
  })

  it('renders nav links', async () => {
    const html = await $fetch('/?subdomain=e2e-home')
    expect(html).toContain('Home')
    expect(html).toContain('About')
  })

  it('renders footer links', async () => {
    const html = await $fetch('/?subdomain=e2e-home')
    expect(html).toContain('Blog')
    expect(html).toContain('Contact')
    expect(html).toContain('Demo')
  })

  it('renders lorem ipsum body content', async () => {
    const html = await $fetch('/?subdomain=e2e-home')
    expect(html).toContain('Lorem ipsum')
  })
})
