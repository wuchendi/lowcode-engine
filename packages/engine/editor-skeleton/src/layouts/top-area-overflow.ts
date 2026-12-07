export interface TopAreaOverflowInput {
  /** Measured widths of the items, in display order */
  widths: readonly number[]
  /** Width the items and the overflow trigger can take */
  available: number
  /** Width of the overflow ("more") trigger */
  triggerWidth: number
  /** Gap between two neighbouring items (and before the trigger) */
  gap: number
}

const size = (value: number) =>
  Number.isFinite(value) && value > 0 ? value : 0

/**
 * How many leading items stay in the top area; the trailing ones go to the
 * overflow menu. The trigger is reserved only when something overflows.
 */
export function countVisibleItems({
  widths,
  available,
  triggerWidth,
  gap,
}: TopAreaOverflowInput): number {
  const items = widths.map(size)
  const spacing = size(gap)
  const total = items.reduce(
    (sum, width, i) => sum + width + (i > 0 ? spacing : 0),
    0,
  )
  if (total <= available) {
    return items.length
  }
  let used = size(triggerWidth)
  let count = 0
  for (const width of items) {
    const next = used + width + spacing
    if (next > available) {
      break
    }
    used = next
    count++
  }
  return count
}
