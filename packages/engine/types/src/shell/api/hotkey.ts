import type { IPublicTypeDisposable, IPublicTypeHotkeyCallback } from '../type'

export interface IPublicApiHotkey {
  /**
   * bind hotkey/hotkeys,
   * @param combos hotkeys, e.g. ['command + s'], ['ctrl + shift + s']
   * @param callback callback function
   * @param action
   */
  bind(
    combos: string[] | string,
    callback: IPublicTypeHotkeyCallback,
    action?: string,
  ): IPublicTypeDisposable

  /**
   * Bind hotkeys to the given window
   * @param window the window object
   */
  mount(window: Window): IPublicTypeDisposable
}
