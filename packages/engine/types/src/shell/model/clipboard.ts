export interface IPublicModelClipboard {
  /**
   * set data to clipboard
   *
   * @param {*} data
   * @since v1.1.0
   */
  setData(data: any): void

  /**
   * set callback for clipboard provide paste data
   *
   * @param {KeyboardEvent} keyboardEvent
   * @param {(data: any, clipboardEvent: ClipboardEvent) => void} cb
   * @since v1.1.0
   */
  waitPasteData(
    keyboardEvent: KeyboardEvent,
    cb: (data: any, clipboardEvent: ClipboardEvent) => void,
  ): void
}
