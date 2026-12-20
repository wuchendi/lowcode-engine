import { clipboard } from '@cdlab996/lowcode-designer'
import type { NodeClipboard } from '@cdlab996/lowcode-types'
import { clipboardSymbol } from '../symbols'

export class Clipboard implements NodeClipboard {
  private readonly [clipboardSymbol]: NodeClipboard

  constructor() {
    this[clipboardSymbol] = clipboard
  }

  setData(data: any): void {
    this[clipboardSymbol].setData(data)
  }

  waitPasteData(
    keyboardEvent: KeyboardEvent,
    cb: (data: any, clipboardEvent: ClipboardEvent) => void,
  ): void {
    this[clipboardSymbol].waitPasteData(keyboardEvent, cb)
  }
}
