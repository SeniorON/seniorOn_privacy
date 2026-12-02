export const siteUrl = (page: 'home' | 'privacy' | 'account' = 'home') =>
  `${import.meta.env.BASE_URL}${page === 'home' ? '' : `?page=${page}`}`

export const assetUrl = (name: string) => `${import.meta.env.BASE_URL}assets/${name}`

export function currentPage(): 'home' | 'privacy' | 'account' {
  const query = new URLSearchParams(window.location.search)
  // Existing OAuth redirect URIs may point at the site root, without a page query.
  if (query.has('code') || query.has('error')) return 'account'
  if (query.get('page') === 'privacy') return 'privacy'
  if (query.get('page') === 'account') return 'account'
  if (window.location.pathname.endsWith('/privacy.html')) return 'privacy'
  if (window.location.pathname.endsWith('/account-deletion.html')) return 'account'
  if (import.meta.env.DEV && query.has('screen')) return 'account'
  return 'home'
}
