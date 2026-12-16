import type { HotkeyCallback } from './'

export interface HotkeyCallbackConfig {
  callback: HotkeyCallback
  modifiers: string[]
  action: string
  seq?: string
  level?: number
  combo?: string
}
