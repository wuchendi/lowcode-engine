import { engineConfig } from '@cdlab996/lowcode-editor-core'
import {
  CENTER_MIN_SIZE,
  clampPaneSize,
  hasStoredPaneSize,
  LEFT_PANE_SIZE,
  RIGHT_AREA_SIZE,
  readPaneSizes,
  writePaneSizes,
} from '../../src/layouts/pane-size'

describe('pane sizes', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    localStorage.clear()
  })

  it('declares defaults and limits', () => {
    expect(LEFT_PANE_SIZE).toEqual({ default: 300, min: 240, max: 600 })
    expect(RIGHT_AREA_SIZE).toEqual({ default: 300, min: 280, max: 600 })
    expect(CENTER_MIN_SIZE).toBe(320)
  })

  it('clamps sizes into the limits', () => {
    expect(clampPaneSize(100, LEFT_PANE_SIZE)).toBe(240)
    expect(clampPaneSize(1000, LEFT_PANE_SIZE)).toBe(600)
    expect(clampPaneSize(420, LEFT_PANE_SIZE)).toBe(420)
    expect(clampPaneSize(100, RIGHT_AREA_SIZE)).toBe(280)
  })

  it('falls back to the default for missing or invalid values', () => {
    for (const value of [undefined, null, NaN, Infinity, '350', {}]) {
      expect(clampPaneSize(value, RIGHT_AREA_SIZE)).toBe(300)
    }
  })

  it('reads the defaults when nothing is stored', () => {
    expect(readPaneSizes()).toEqual({ leftPaneWidth: 300, rightAreaWidth: 300 })
  })

  it('clamps invalid stored values', () => {
    const preference = engineConfig.getPreference()
    preference.set('leftPaneWidth', 'wide', 'skeleton')
    preference.set('rightAreaWidth', 5000, 'skeleton')
    expect(readPaneSizes()).toEqual({ leftPaneWidth: 300, rightAreaWidth: 600 })
  })

  it('persists sizes in the skeleton preferences', () => {
    writePaneSizes({ leftPaneWidth: 420, rightAreaWidth: 10 })
    const preference = engineConfig.getPreference()
    expect(preference.get('leftPaneWidth', 'skeleton')).toBe(420)
    expect(preference.get('rightAreaWidth', 'skeleton')).toBe(280)
    expect(readPaneSizes()).toEqual({ leftPaneWidth: 420, rightAreaWidth: 280 })
  })

  it('keeps the other size when writing one', () => {
    writePaneSizes({ leftPaneWidth: 400, rightAreaWidth: 360 })
    writePaneSizes({ rightAreaWidth: 320 })
    expect(readPaneSizes()).toEqual({ leftPaneWidth: 400, rightAreaWidth: 320 })
  })

  it('tells whether a size is stored', () => {
    expect(hasStoredPaneSize('leftPaneWidth')).toBe(false)
    writePaneSizes({ leftPaneWidth: 400 })
    expect(hasStoredPaneSize('leftPaneWidth')).toBe(true)
    expect(hasStoredPaneSize('rightAreaWidth')).toBe(false)
  })

  it('round-trips without localStorage', () => {
    vi.stubGlobal('localStorage', {
      getItem() {
        throw new Error('unavailable')
      },
      setItem() {
        throw new Error('unavailable')
      },
      removeItem() {
        throw new Error('unavailable')
      },
    })
    writePaneSizes({ leftPaneWidth: 512, rightAreaWidth: 333 })
    expect(readPaneSizes()).toEqual({ leftPaneWidth: 512, rightAreaWidth: 333 })
  })
})
