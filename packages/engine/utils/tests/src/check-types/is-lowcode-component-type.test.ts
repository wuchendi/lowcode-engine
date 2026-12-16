import type {
  LowCodeComponent,
  ProCodeComponent,
} from '@cdlab996/lowcode-types'
import { isLowCodeComponentType } from '../../../src/check-types/is-lowcode-component-type'

describe('isLowCodeComponentType', () => {
  test('should return true for a low code component type', () => {
    const desc: LowCodeComponent = {
      // create a valid low code component description
    }

    expect(isLowCodeComponentType(desc)).toBe(true)
  })

  test('should return false for a pro code component type', () => {
    const desc: ProCodeComponent = {
      // create a valid pro code component description
      package: 'pro-code',
    }

    expect(isLowCodeComponentType(desc)).toBe(false)
  })
})
