import type { Dispose, HotkeyCallback } from '../type'

export interface Hotkey {
  /**
   * bind hotkey/hotkeys,
   * @param combos hotkeys, e.g. ['command + s'], ['ctrl + shift + s']
   * @param callback callback function
   * @param action
   */
  bind(
    combos: string[] | string,
    callback: HotkeyCallback,
    action?: string,
  ): Dispose

  /**
   * Bind hotkeys to the given window
   * @param window the window object
   */
  mount(window: Window): Dispose
}
