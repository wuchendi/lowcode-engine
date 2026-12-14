/**
 * Adds the CSS of a root to the document while it is mounted. Returns the
 * function removing it.
 */
export function mountCss(css: string | undefined, doc = globalThis.document) {
  if (!css || !doc) return () => {}
  const style = doc.createElement('style')
  style.setAttribute('data-lce-css', '')
  style.textContent = css
  doc.head.appendChild(style)
  return () => style.remove()
}
