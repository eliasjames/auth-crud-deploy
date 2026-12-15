import { describe, it, expect, vi } from 'vitest'
import { mockNuxtImport } from '@nuxt/test-utils/runtime'
import { useSubdomainFetchOpts, useSubdomain } from '~/composables/useSubdomain'

const useFetchMock = vi.hoisted(() => vi.fn())
mockNuxtImport('useFetch', () => useFetchMock)

// import.meta.dev is false in the vitest nuxt build environment,
// so useSubdomainFetchOpts returns {} (production behaviour).
describe('useSubdomainFetchOpts', () => {
  it('returns empty opts in production mode', () => {
    expect(useSubdomainFetchOpts()).toEqual({})
  })
})

describe('useSubdomain', () => {
  it('fetches from /api/subdomain/current', () => {
    useFetchMock.mockReturnValue({ data: ref(null), error: ref(null) })
    useSubdomain()
    expect(useFetchMock.mock.calls.at(-1)?.[0]).toBe('/api/subdomain/current')
  })

  it('passes opts from useSubdomainFetchOpts', () => {
    useFetchMock.mockReturnValue({ data: ref(null), error: ref(null) })
    useSubdomain()
    expect(useFetchMock.mock.calls.at(-1)?.[1]).toEqual(useSubdomainFetchOpts())
  })

  it('returns the useFetch result', () => {
    const mockResult = { data: ref({ slug: 'alpha', name: 'Alpha Blog' }), error: ref(null) }
    useFetchMock.mockReturnValue(mockResult)
    expect(useSubdomain()).toBe(mockResult)
  })
})
