import type { DragNodeDataObject } from '@cdlab996/lowcode-types'
import { DragObjectType } from '@cdlab996/lowcode-types'
import { isDragNodeDataObject } from '../../../src/check-types/is-drag-node-data-object'

describe('isDragNodeDataObject', () => {
  test('should return true for valid DragNodeDataObject', () => {
    const obj: DragNodeDataObject = {
      type: DragObjectType.NodeData,
    }

    expect(isDragNodeDataObject(obj)).toBe(true)
  })

  test('should return false for invalid DragNodeDataObject', () => {
    const obj: any = {
      type: 'InvalidType',
    }

    expect(isDragNodeDataObject(obj)).toBe(false)
  })

  test('should return false for null or undefined', () => {
    expect(isDragNodeDataObject(null)).toBe(false)
    expect(isDragNodeDataObject(undefined)).toBe(false)
  })
})
