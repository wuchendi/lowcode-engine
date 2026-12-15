import { afterEach, describe, expect, it, vi } from 'vitest'
import Preference from '../src/utils/preference'

describe('Preference', () => {
  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('stores JSON values in localStorage under the prefixed key', () => {
    const preference = new Preference()
    preference.set('pinned', { a: 1 }, 'skeleton')
    expect(localStorage.getItem('ale_skeleton.pinned')).toBe('{"a":1}')
    expect(preference.get('pinned', 'skeleton')).toEqual({ a: 1 })
    expect(preference.contains('pinned', 'skeleton')).toBe(true)
  })

  it('uses the inner module when none is given', () => {
    new Preference().set('flag', false)
    expect(localStorage.getItem('ale___inner__.flag')).toBe('false')
  })

  it('returns undefined for missing keys and removes keys set to undefined', () => {
    const preference = new Preference()
    expect(preference.get('missing', 'm')).toBeUndefined()
    expect(preference.contains('missing', 'm')).toBe(false)
    preference.set('k', 1, 'm')
    preference.set('k', undefined, 'm')
    expect(localStorage.getItem('ale_m.k')).toBeNull()
  })

  it('returns non-JSON raw strings as they are', () => {
    localStorage.setItem('ale_m.raw', 'not json')
    expect(new Preference().get('raw', 'm')).toBe('not json')
  })

  it('keeps working in memory when localStorage throws', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('denied')
    })
    const preference = new Preference()
    preference.set('k', 'v', 'm')
    expect(preference.get('k', 'm')).toBe('v')
  })
})
