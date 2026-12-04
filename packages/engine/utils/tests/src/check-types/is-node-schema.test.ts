import { isNodeSchema } from '../../../src/check-types/is-node-schema'

describe('isNodeSchema', () => {
  it('should return true for valid IPublicTypeNodeSchema', () => {
    const validData = {
      componentName: 'Component',
      isNode: false,
    }
    expect(isNodeSchema(validData)).toBe(true)
  })

  it('should return false for null or undefined', () => {
    expect(isNodeSchema(null)).toBe(false)
    expect(isNodeSchema(undefined)).toBe(false)
  })

  it('should return false if componentName is missing', () => {
    const invalidData = {
      isNode: false,
    }
    expect(isNodeSchema(invalidData)).toBe(false)
  })

  it('should return false if isNode is true', () => {
    const invalidData = {
      componentName: 'Component',
      isNode: true,
    }
    expect(isNodeSchema(invalidData)).toBe(false)
  })

  it('should return false for other data types', () => {
    expect(isNodeSchema('string')).toBe(false)
    expect(isNodeSchema(123)).toBe(false)
    expect(isNodeSchema([])).toBe(false)
    expect(isNodeSchema({})).toBe(false)
  })
})
