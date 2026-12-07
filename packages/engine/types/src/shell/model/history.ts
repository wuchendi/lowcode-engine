import type { IPublicTypeDisposable } from '../type'

export interface IPublicModelHistory {
  /**
   * go to a specific history
   * @param cursor
   */
  go(cursor: number): void

  /**
   * go backward in history
   */
  back(): void

  /**
   * go forward in history
   */
  forward(): void

  /**
   * do save current change as a record in history
   */
  savePoint(): void

  /**
   * check if there is unsaved change for history
   */
  isSavePoint(): boolean

  /**
   * get flags in number which indicat current change state
   *
   *  |    1     |     1    |    1     |
   *  | -------- | -------- | -------- |
   *  | modified | redoable | undoable |
   * eg.
   *  7 means : modified && redoable && undoable
   *  5 means : modified && undoable
   */
  getState(): number

  /**
   * monitor on stateChange event
   * @param func
   */
  onChangeState(func: () => any): IPublicTypeDisposable

  /**
   * monitor on cursorChange event
   * @param func
   */
  onChangeCursor(func: () => any): IPublicTypeDisposable
}
