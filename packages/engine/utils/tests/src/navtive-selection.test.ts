// @vitest-environment jsdom
import {
  nativeSelectionEnabled,
  setNativeSelection,
} from '../../src/navtive-selection'

describe('setNativeSelection', () => {
  beforeEach(() => {
    // Reset nativeSelectionEnabled before each test
    setNativeSelection(true)
  })

  test('should enable native selection', () => {
    setNativeSelection(true)
    expect(nativeSelectionEnabled).toBe(true)
  })

  test('should disable native selection', () => {
    setNativeSelection(false)
    expect(nativeSelectionEnabled).toBe(false)
  })
})
