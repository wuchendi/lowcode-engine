import type { LOCALES } from './locales'

function link(label: string, params: URLSearchParams, current: boolean) {
  const a = document.createElement('a')
  a.href = `?${params}`
  a.textContent = label
  if (current) a.style.fontWeight = '600'
  return a
}

/** Links to the other pages and locales, above the preview. */
export function renderPreviewNav(
  pages: { fileName?: string }[],
  current: { fileName?: string } | undefined,
  locales: typeof LOCALES,
  locale: string,
  params: URLSearchParams,
) {
  if (pages.length < 2 && locales.length < 2) return
  const nav = document.createElement('nav')
  nav.className = 'lowcode-preview-pages'
  nav.style.cssText =
    'display: flex; gap: 12px; padding: 8px 12px; border-bottom: 1px solid #e6e6e6; font-size: 13px'
  if (pages.length > 1) {
    for (const root of pages) {
      const search = new URLSearchParams(params)
      search.set('page', root.fileName ?? '')
      nav.appendChild(link(root.fileName ?? '', search, root === current))
    }
  }
  if (locales.length > 1) {
    const spacer = document.createElement('span')
    spacer.style.flex = '1'
    nav.appendChild(spacer)
    for (const { label, value } of locales) {
      const search = new URLSearchParams(params)
      search.set('locale', value)
      nav.appendChild(link(label, search, value === locale))
    }
  }
  document.body.prepend(nav)
}
