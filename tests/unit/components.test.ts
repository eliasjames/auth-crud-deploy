import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppHeader from '~/components/AppHeader.vue'
import AppFooter from '~/components/AppFooter.vue'

describe('AppHeader', () => {
  it('renders logo', async () => {
    const wrapper = await mountSuspended(AppHeader)
    expect(wrapper.text()).toContain('logo')
  })

  it('renders login link', async () => {
    const wrapper = await mountSuspended(AppHeader)
    expect(wrapper.text()).toContain('Login')
  })

  it('renders nav links', async () => {
    const wrapper = await mountSuspended(AppHeader)
    const text = wrapper.text()
    expect(text).toContain('Home')
    expect(text).toContain('About')
    expect(text).toContain('Contact')
  })
})

describe('AppFooter', () => {
  it('renders about link', async () => {
    const wrapper = await mountSuspended(AppFooter)
    expect(wrapper.text()).toContain('About')
  })

  it('renders all footer links', async () => {
    const wrapper = await mountSuspended(AppFooter)
    const text = wrapper.text()
    expect(text).toContain('Blog')
    expect(text).toContain('Contact')
    expect(text).toContain('Demo')
  })
})
