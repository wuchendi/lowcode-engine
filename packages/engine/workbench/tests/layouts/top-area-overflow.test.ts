import { countVisibleItems } from '../../src/layouts/top-area-overflow'

describe('countVisibleItems', () => {
  const base = { triggerWidth: 32, gap: 8 }

  it('keeps every item when they all fit, without reserving the trigger', () => {
    // 100 + 8 + 100 + 8 + 100 = 316; with the trigger it would not fit
    expect(
      countVisibleItems({ ...base, widths: [100, 100, 100], available: 320 }),
    ).toBe(3)
  })

  it('keeps every item on an exact fit', () => {
    expect(
      countVisibleItems({ ...base, widths: [100, 100, 100], available: 316 }),
    ).toBe(3)
  })

  it('moves the trailing item out when one does not fit', () => {
    // two items + trigger: 100 + 8 + 100 + 8 + 32 = 248
    expect(
      countVisibleItems({ ...base, widths: [100, 100, 100], available: 315 }),
    ).toBe(2)
  })

  it('reserves the trigger width once something overflows', () => {
    // 100 + 8 + 100 + 8 + 32 = 248 does not fit 247, so only one stays
    expect(
      countVisibleItems({ ...base, widths: [100, 100, 100], available: 247 }),
    ).toBe(1)
    expect(
      countVisibleItems({ ...base, widths: [100, 100, 100], available: 248 }),
    ).toBe(2)
  })

  it('moves every item out when not even the first fits next to the trigger', () => {
    expect(
      countVisibleItems({ ...base, widths: [100, 100], available: 120 }),
    ).toBe(0)
    expect(
      countVisibleItems({ ...base, widths: [100, 100], available: 0 }),
    ).toBe(0)
  })

  it('accounts for the gap between items', () => {
    expect(
      countVisibleItems({
        widths: [50, 50],
        available: 100,
        triggerWidth: 10,
        gap: 0,
      }),
    ).toBe(2)
    expect(
      countVisibleItems({
        widths: [50, 50],
        available: 100,
        triggerWidth: 10,
        gap: 1,
      }),
    ).toBe(1)
  })

  it('treats zero and NaN widths as zero', () => {
    expect(
      countVisibleItems({
        widths: [Number.NaN, 0, 100],
        available: 116,
        triggerWidth: 32,
        gap: 8,
      }),
    ).toBe(3)
  })

  it('keeps nothing for an empty list', () => {
    expect(countVisibleItems({ ...base, widths: [], available: 100 })).toBe(0)
  })
})
