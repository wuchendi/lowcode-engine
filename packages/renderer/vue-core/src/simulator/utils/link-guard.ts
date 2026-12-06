/** Keeps the links of the canvas from navigating while `active()`. */
export function installLinkGuard(active: () => boolean): () => void {
  const guard = (e: Event) => {
    if (active() && (e.target as Element | null)?.closest?.('a, area')) {
      e.preventDefault()
    }
  }
  document.addEventListener('click', guard, true)
  document.addEventListener('auxclick', guard, true)
  return () => {
    document.removeEventListener('click', guard, true)
    document.removeEventListener('auxclick', guard, true)
  }
}
