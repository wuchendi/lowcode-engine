import type { Hotkey as InnerHotkey } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicApiHotkey,
  IPublicTypeDisposable,
  IPublicTypeHotkeyCallback,
  IPublicTypeHotkeyCallbacks,
} from '@cdlab996/lowcode-types'
import { hotkeySymbol } from '../symbols'

const innerHotkeySymbol = Symbol('innerHotkey')

export class Hotkey implements IPublicApiHotkey {
  private readonly [innerHotkeySymbol]: InnerHotkey
  get [hotkeySymbol](): InnerHotkey {
    return this[innerHotkeySymbol]
  }

  constructor(hotkey: InnerHotkey) {
    this[innerHotkeySymbol] = hotkey
  }

  get callbacks(): IPublicTypeHotkeyCallbacks {
    return this[hotkeySymbol].callBacks
  }

  /**
   * Bind a hotkey
   * @param combos hotkeys, e.g. ['command + s'], ['ctrl + shift + s']
   * @param callback callback
   * @param action
   * @returns
   */
  bind(
    combos: string[] | string,
    callback: IPublicTypeHotkeyCallback,
    action?: string,
  ): IPublicTypeDisposable {
    this[hotkeySymbol].bind(combos, callback, action)
    return () => {
      this[hotkeySymbol].unbind(combos, callback, action)
    }
  }

  /**
   * Bind hotkeys on the given window
   * @param window the window object
   */
  mount(window: Window) {
    return this[hotkeySymbol].mount(window)
  }
}
