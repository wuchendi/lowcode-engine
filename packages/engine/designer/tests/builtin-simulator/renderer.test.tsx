import '../fixtures/window'
import { isSimulatorRenderer } from '../../src/builtin-simulator/renderer'
import { getMockRenderer } from '../utils'

describe('simulator renderer', () => {
  it('renderer', () => {
    expect(isSimulatorRenderer(getMockRenderer())).toBeTruthy()
  })
})
