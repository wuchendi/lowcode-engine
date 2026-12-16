import type { EngineConfig } from '@cdlab996/lowcode-engine-core'

export interface PaneSizeLimits {
  default: number
  min: number
  max: number
}

/** Width (px) of the left fixed pane, also the width the left float pane opens at. */
export const LEFT_PANE_SIZE: PaneSizeLimits = {
  default: 300,
  min: 240,
  max: 600,
}

/** Width (px) of the right area. */
export const RIGHT_AREA_SIZE: PaneSizeLimits = {
  default: 300,
  min: 280,
  max: 600,
}

/** Minimum width (px) of the center (canvas) pane. */
export const CENTER_MIN_SIZE = 320

export interface PaneSizes {
  leftPaneWidth: number
  rightAreaWidth: number
}

const MODULE = 'workbench'

const LIMITS: Record<keyof PaneSizes, PaneSizeLimits> = {
  leftPaneWidth: LEFT_PANE_SIZE,
  rightAreaWidth: RIGHT_AREA_SIZE,
}

export function clampPaneSize(value: unknown, limits: PaneSizeLimits): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return limits.default
  }
  return Math.min(limits.max, Math.max(limits.min, value))
}

export function hasStoredPaneSize(
  config: EngineConfig,
  key: keyof PaneSizes,
): boolean {
  return config.getPreference().contains(key, MODULE)
}

export function readPaneSizes(config: EngineConfig): PaneSizes {
  const preference = config.getPreference()
  return {
    leftPaneWidth: clampPaneSize(
      preference.get('leftPaneWidth', MODULE),
      LEFT_PANE_SIZE,
    ),
    rightAreaWidth: clampPaneSize(
      preference.get('rightAreaWidth', MODULE),
      RIGHT_AREA_SIZE,
    ),
  }
}

export function writePaneSizes(
  config: EngineConfig,
  sizes: Partial<PaneSizes>,
): void {
  const preference = config.getPreference()
  for (const key of Object.keys(sizes) as (keyof PaneSizes)[]) {
    const value = sizes[key]
    if (value !== undefined) {
      preference.set(key, clampPaneSize(value, LIMITS[key]), MODULE)
    }
  }
}
