import { isObject } from '../../src/is-object'

describe('isObject', () => {
  it('should return true for an object', () => {
    const obj = { key: 'value' }
    const result = isObject(obj)
    expect(result).toBe(true)
  })

  it('should return false for null', () => {
    const result = isObject(null)
    expect(result).toBe(false)
  })

  it('should return false for a non-object value', () => {
    const value = 42 // Not an object
    const result = isObject(value)
    expect(result).toBe(false)
  })
})
