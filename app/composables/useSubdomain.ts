export const useSubdomainFetchOpts = () => {
  const route = useRoute()
  return import.meta.dev ? { query: { subdomain: route.query.subdomain } } : {}
}

export const useSubdomain = () => useFetch('/api/subdomain/current', useSubdomainFetchOpts())
