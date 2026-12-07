import { describe, expect, it } from 'vitest'
import { isNil, isObject, isString } from '../src'

describe('isNil', () => {
  it('is true for null and undefined only', () => {
    expect(isNil(null)).toBe(true)
    expect(isNil(undefined)).toBe(true)
    expect(isNil(0)).toBe(false)
    expect(isNil('')).toBe(false)
  })
})

describe('isObject', () => {
  it('is true for objects and false for null', () => {
    expect(isObject({})).toBe(true)
    expect(isObject([])).toBe(true)
    expect(isObject(null)).toBe(false)
    expect(isObject('a')).toBe(false)
  })
})

describe('isString', () => {
  it('is true for string primitives only', () => {
    expect(isString('111')).toBe(true)
    expect(isString('')).toBe(true)
    expect(isString(123)).toBe(false)
    expect(isString([])).toBe(false)
    expect(isString({})).toBe(false)
    expect(isString(null)).toBe(false)
    expect(isString(undefined)).toBe(false)
    expect(isString(true)).toBe(false)
  })
})
