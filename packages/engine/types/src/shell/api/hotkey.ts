import type {
  IPublicTypeDisposable,
  IPublicTypeHotkeyCallback,
  IPublicTypeHotkeyCallbacks,
} from '../type'

export interface IPublicApiHotkey {
  /**
   * Get the current hotkey config
   *
   * @experimental
   * @since v1.1.0
   */
  get callbacks(): IPublicTypeHotkeyCallbacks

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
