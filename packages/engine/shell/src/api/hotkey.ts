import type { Hotkey as InnerHotkey } from '@cdlab996/lowcode-engine-core'
import type { Disposables } from '@cdlab996/lowcode-shared'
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

  constructor(
    hotkey: InnerHotkey,
    private readonly disposables?: Disposables,
  ) {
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
    const unbind = () => {
      this[hotkeySymbol].unbind(combos, callback, action)
    }
    return this.disposables?.add(unbind) ?? unbind
  }

  /**
   * Bind hotkeys on the given window
   * @param window the window object
   */
  mount(window: Window) {
    const unmount = this[hotkeySymbol].mount(window)
    return this.disposables?.add(unmount) ?? unmount
  }
}
