import { isRegExp, isString, shouldUseVariableSetter } from '../../src/misc'

describe('isString', () => {
  it('should return true for a string', () => {
    const stringValue = 'Hello, world!'
    const result = isString(stringValue)
    expect(result).toBe(true)
  })

  it('should return true for an empty string', () => {
    const emptyString = ''
    const result = isString(emptyString)
    expect(result).toBe(true)
  })

  it('should return false for a number', () => {
    const numberValue = 42 // Not a string
    const result = isString(numberValue)
    expect(result).toBe(false)
  })

  it('should return false for an object', () => {
    const objectValue = { key: 'value' } // Not a string
    const result = isString(objectValue)
    expect(result).toBe(false)
  })

  it('should return false for null', () => {
    const result = isString(null)
    expect(result).toBe(false)
  })

  it('should return false for undefined', () => {
    const undefinedValue = undefined
    const result = isString(undefinedValue)
    expect(result).toBe(false)
  })

  it('should return false for a boolean', () => {
    const booleanValue = true // Not a string
    const result = isString(booleanValue)
    expect(result).toBe(false)
  })
})

describe('isRegExp', () => {
  it('should return true for a valid RegExp', () => {
    const regex = /test/
    const result = isRegExp(regex)
    expect(result).toBe(true)
  })

  it('should return false for a non-RegExp object', () => {
    const nonRegExp = { test: /test/ }
    const result = isRegExp(nonRegExp)
    expect(result).toBe(false)
  })

  it('should return false for null', () => {
    const result = isRegExp(null)
    expect(result).toBe(false)
  })
})

it('shouldUseVariableSetter', () => {
  expect(shouldUseVariableSetter(false, true)).toBeFalsy()
  expect(shouldUseVariableSetter(true, true)).toBeTruthy()
  expect(shouldUseVariableSetter(true, false)).toBeTruthy()
  expect(shouldUseVariableSetter(undefined, false)).toBeFalsy()
  expect(shouldUseVariableSetter(undefined, true)).toBeTruthy()
})
