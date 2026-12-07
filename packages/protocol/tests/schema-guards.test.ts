import { describe, expect, it } from 'vitest'
import { isJSSlot } from '../src'

describe('isJSSlot', () => {
  it('accepts JSSlot objects only', () => {
    expect(isJSSlot({ type: 'JSSlot' })).toBe(true)
    expect(isJSSlot(null)).toBe(false)
    expect(isJSSlot(undefined)).toBe(false)
    expect(isJSSlot('stringValue')).toBe(false)
    expect(isJSSlot([1, 2, 3])).toBe(false)
    expect(isJSSlot({ type: 'anyOtherType' })).toBe(false)
  })

  it('does not read the legacy JSBlock type as a slot', () => {
    expect(isJSSlot({ type: 'JSBlock' })).toBe(false)
  })
})
