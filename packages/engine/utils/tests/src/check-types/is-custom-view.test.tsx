import type { CustomView } from '@cdlab996/lowcode-types'
import type React from 'react'
import { isCustomView } from '../../../src/check-types/is-custom-view'

describe('isCustomView', () => {
  test('should return true when obj is a valid React element', () => {
    const obj: CustomView = <div>Hello, World!</div>
    expect(isCustomView(obj)).toBe(true)
  })

  test('should return true when obj is a valid React component', () => {
    const MyComponent: React.FC = () => <div>Hello, World!</div>
    const obj: CustomView = MyComponent
    expect(isCustomView(obj)).toBe(true)
  })

  test('should return false when obj is null or undefined', () => {
    expect(isCustomView(null)).toBe(false)
    expect(isCustomView(undefined)).toBe(false)
  })

  test('should return false when obj is not a valid React element or component', () => {
    const obj: CustomView = 'not a valid object'
    expect(isCustomView(obj)).toBe(false)
  })
})
