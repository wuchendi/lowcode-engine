import {
  DropLocation,
  getRectTarget,
  getWindow,
  isChildInline,
  isRowContainer,
  isVertical,
  isVerticalContainer,
} from '../../src/designer/location'
import { getMockElement } from '../utils'

describe('DropLocation 测试', () => {
  it('constructor', () => {
    const mockTarget = { document }
    const mockDetail = {}
    const mockSource = {}
    const mockEvent = { type: 'LocateEvent', nodes: [] }
    const loc = new DropLocation({
      target: mockTarget,
      detail: mockDetail,
      source: mockSource,
      event: mockEvent,
    })

    expect(loc.document).toBe(document)
    expect(loc.target).toBe(mockTarget)
    expect(loc.detail).toBe(mockDetail)
    expect(loc.source).toBe(mockSource)
    expect(loc.event).toBe(mockEvent)

    const mockEvent2 = { type: 'LocateEvent', data: [] }
    const loc2 = loc.clone(mockEvent2)
    expect(loc2.target).toBe(mockTarget)
    expect(loc2.detail).toBe(mockDetail)
    expect(loc2.source).toBe(mockSource)
    expect(loc2.event).toBe(mockEvent2)
  })
})

it('isRowContainer', () => {
  expect(isRowContainer({ nodeType: Node.TEXT_NODE })).toBeTruthy()
  window.getComputedStyle = vi
    .fn(() => {
      return {
        getPropertyValue: (pName) => {
          return pName === 'display' ? 'flex' : ''
        },
      }
    })
    .mockImplementationOnce(() => {
      return {
        getPropertyValue: (pName) => {
          return pName === 'display' ? 'flex' : 'column'
        },
      }
    })
    .mockImplementationOnce(() => {
      return {
        getPropertyValue: (pName) => {
          return pName === 'display' ? 'grid' : 'column'
        },
      }
    })
  expect(isRowContainer(getMockElement('div'))).toBeFalsy()
  expect(isRowContainer(getMockElement('div'))).toBeTruthy()
  expect(isRowContainer(getMockElement('div'))).toBeTruthy()
})

it('isChildInline', () => {
  window.getComputedStyle = vi.fn(() => {
    return {
      getPropertyValue: (pName) => {
        return pName === 'display' ? 'inline' : 'float'
      },
    }
  })

  expect(isChildInline({ nodeType: Node.TEXT_NODE })).toBeTruthy()
  expect(isChildInline(getMockElement('div'))).toBeTruthy()
})

it('getRectTarget', () => {
  expect(getRectTarget()).toBeNull()
  expect(getRectTarget({ computed: false })).toBeNull()
  expect(getRectTarget({ elements: [{}] })).toEqual({})
})

it('isVerticalContainer', () => {
  window.getComputedStyle = vi.fn(() => {
    return {
      getPropertyValue: (pName) => {
        return pName === 'display' ? 'flex' : 'row'
      },
    }
  })
  expect(isVerticalContainer()).toBeFalsy()
  expect(
    isVerticalContainer({ elements: [getMockElement('div')] }),
  ).toBeTruthy()
})

it('isVertical', () => {
  expect(isVertical({ elements: [] })).toBeFalsy()
  expect(isVertical({ elements: [getMockElement('div')] })).toBeFalsy()
  const e1 = getMockElement('div')
  const e2 = getMockElement('div')
  e2.appendChild(e1)
  expect(isVertical({ elements: [e1] })).toBeTruthy()
  window.getComputedStyle = vi.fn(() => {
    return {
      getPropertyValue: (pName) => {
        return pName === 'display' ? 'inline' : 'float'
      },
    }
  })
  expect(isVertical({ elements: [getMockElement('div')] })).toBeTruthy()
})

it('getWindow', () => {
  const mockElem = getMockElement('div')
  expect(getWindow(mockElem)).toBe(window)
  expect(getWindow(document)).toBe(window)
})
