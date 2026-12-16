import { EngineConfig } from '@cdlab996/lowcode-engine-core'
import {
  CENTER_MIN_SIZE,
  clampPaneSize,
  hasStoredPaneSize,
  LEFT_PANE_SIZE,
  RIGHT_AREA_SIZE,
  readPaneSizes,
  writePaneSizes,
} from '../../src/layouts/pane-size'

const config = new EngineConfig()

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
    expect(readPaneSizes(config)).toEqual({
      leftPaneWidth: 300,
      rightAreaWidth: 300,
    })
  })

  it('clamps invalid stored values', () => {
    const preference = config.getPreference()
    preference.set('leftPaneWidth', 'wide', 'workbench')
    preference.set('rightAreaWidth', 5000, 'workbench')
    expect(readPaneSizes(config)).toEqual({
      leftPaneWidth: 300,
      rightAreaWidth: 600,
    })
  })

  it('persists sizes in the workbench preferences', () => {
    writePaneSizes(config, { leftPaneWidth: 420, rightAreaWidth: 10 })
    const preference = config.getPreference()
    expect(preference.get('leftPaneWidth', 'workbench')).toBe(420)
    expect(preference.get('rightAreaWidth', 'workbench')).toBe(280)
    expect(readPaneSizes(config)).toEqual({
      leftPaneWidth: 420,
      rightAreaWidth: 280,
    })
  })

  it('keeps the other size when writing one', () => {
    writePaneSizes(config, { leftPaneWidth: 400, rightAreaWidth: 360 })
    writePaneSizes(config, { rightAreaWidth: 320 })
    expect(readPaneSizes(config)).toEqual({
      leftPaneWidth: 400,
      rightAreaWidth: 320,
    })
  })

  it('tells whether a size is stored', () => {
    expect(hasStoredPaneSize(config, 'leftPaneWidth')).toBe(false)
    writePaneSizes(config, { leftPaneWidth: 400 })
    expect(hasStoredPaneSize(config, 'leftPaneWidth')).toBe(true)
    expect(hasStoredPaneSize(config, 'rightAreaWidth')).toBe(false)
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
    writePaneSizes(config, { leftPaneWidth: 512, rightAreaWidth: 333 })
    expect(readPaneSizes(config)).toEqual({
      leftPaneWidth: 512,
      rightAreaWidth: 333,
    })
  })
})
