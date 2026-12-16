import { DragObjectType } from '@cdlab996/lowcode-types'
import { isDragNodeObject } from '../../../src/check-types/is-drag-node-object'

describe('isDragNodeObject', () => {
  it('should return true if the object is of DragNodeObject type and has type DragObjectType.Node', () => {
    const obj = {
      type: DragObjectType.Node,
      //... other properties
    }

    expect(isDragNodeObject(obj)).toBe(true)
  })

  it('should return false if the object is not of DragNodeObject type', () => {
    const obj = {
      type: DragObjectType.OtherType,
      //... other properties
    }

    expect(isDragNodeObject(obj)).toBe(false)
  })

  it('should return false if the object is of DragNodeObject type but type is not DragObjectType.Node', () => {
    const obj = {
      type: DragObjectType.OtherType,
      //... other properties
    }

    expect(isDragNodeObject(obj)).toBe(false)
  })

  it('should return false if the object is null or undefined', () => {
    expect(isDragNodeObject(null)).toBe(false)
    expect(isDragNodeObject(undefined)).toBe(false)
  })
})
