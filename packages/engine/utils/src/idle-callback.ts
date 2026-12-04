/**
 * `requestIdleCallback` with a `setTimeout` fallback for environments
 * (Safari, jsdom) that lack it.
 */
export function requestIdle(fn: () => void): number {
  if (typeof window.requestIdleCallback === 'function') {
    return window.requestIdleCallback(fn)
  }
  return window.setTimeout(fn, 1)
}

export function cancelIdle(id: number): void {
  if (typeof window.cancelIdleCallback === 'function') {
    window.cancelIdleCallback(id)
  } else {
    window.clearTimeout(id)
  }
}
