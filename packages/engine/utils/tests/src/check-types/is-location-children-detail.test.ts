import type { LocationChildrenDetail } from '@cdlab996/lowcode-types'
import { LocationDetailType } from '@cdlab996/lowcode-types'
import { isLocationChildrenDetail } from '../../../src/check-types/is-location-children-detail'

describe('isLocationChildrenDetail', () => {
  it('should return true when obj is LocationChildrenDetail', () => {
    const obj: LocationChildrenDetail = {
      type: LocationDetailType.Children,
    }

    expect(isLocationChildrenDetail(obj)).toBe(true)
  })

  it('should return false when obj is not LocationChildrenDetail', () => {
    const obj = {
      type: 'other',
    }

    expect(isLocationChildrenDetail(obj)).toBe(false)
    expect(isLocationChildrenDetail(null)).toBe(false)
    expect(isLocationChildrenDetail(undefined)).toBe(false)
    expect(isLocationChildrenDetail('string')).toBe(false)
    expect(isLocationChildrenDetail(0)).toBe(false)
    expect(isLocationChildrenDetail(2)).toBe(false)
  })
})
