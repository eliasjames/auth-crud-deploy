import { describe, it, expect, vi } from 'vitest'
import { mountSuspended, mockNuxtImport } from '@nuxt/test-utils/runtime'
import BlogIndex from '~/pages/blog/index.vue'

const mockPosts = [
  {
    id: 1,
    title: 'Published Post',
    publishedAt: new Date(Date.now() - 86_400_000).toISOString(),
    categoryName: 'Technology',
  },
  {
    id: 2,
    title: 'Another Post',
    publishedAt: new Date(Date.now() - 172_800_000).toISOString(),
    categoryName: 'Lifestyle',
  },
]

const useFetchMock = vi.hoisted(() => vi.fn())

mockNuxtImport('useFetch', () => useFetchMock)

describe('Blog index page', () => {
  it('renders post titles', async () => {
    useFetchMock.mockResolvedValue({ data: ref(mockPosts), error: ref(null) })
    const wrapper = await mountSuspended(BlogIndex)
    const text = wrapper.text()
    expect(text).toContain('Published Post')
    expect(text).toContain('Another Post')
  })

  it('renders category names', async () => {
    useFetchMock.mockResolvedValue({ data: ref(mockPosts), error: ref(null) })
    const wrapper = await mountSuspended(BlogIndex)
    expect(wrapper.text()).toContain('Technology')
    expect(wrapper.text()).toContain('Lifestyle')
  })

  it('renders read more links', async () => {
    useFetchMock.mockResolvedValue({ data: ref(mockPosts), error: ref(null) })
    const wrapper = await mountSuspended(BlogIndex)
    expect(wrapper.text()).toContain('Read more')
  })

  it('renders empty message when no posts', async () => {
    useFetchMock.mockResolvedValue({ data: ref([]), error: ref(null) })
    const wrapper = await mountSuspended(BlogIndex)
    expect(wrapper.text()).toContain('No posts yet.')
  })
})
