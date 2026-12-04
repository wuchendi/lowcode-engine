import type {
  IDocumentModel as InnerDocumentModel,
  IHistory as InnerHistory,
} from '@cdlab996/lowcode-designer'
import type {
  IPublicModelHistory,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import { documentSymbol, historySymbol } from '../symbols'

export class History implements IPublicModelHistory {
  private readonly [documentSymbol]: InnerDocumentModel

  private get [historySymbol](): InnerHistory {
    return this[documentSymbol].getHistory()
  }

  constructor(document: InnerDocumentModel) {
    this[documentSymbol] = document
  }

  /**
   * Go to the given position in history
   * @param cursor
   */
  go(cursor: number): void {
    this[historySymbol].go(cursor)
  }

  /**
   * Step back in history
   */
  back(): void {
    this[historySymbol].back()
  }

  /**
   * Step forward in history
   */
  forward(): void {
    this[historySymbol].forward()
  }

  /**
   * Save the current state
   */
  savePoint(): void {
    this[historySymbol].savePoint()
  }

  /**
   * Whether this is the save point, i.e. whether there are unsaved state changes
   * @returns
   */
  isSavePoint(): boolean {
    return this[historySymbol].isSavePoint()
  }

  /**
   * Get the state, telling whether undo / redo is possible
   * @returns
   */
  getState(): number {
    return this[historySymbol].getState()
  }

  /**
   * Listen to state change events
   * @param func
   * @returns
   */
  onChangeState(func: () => any): IPublicTypeDisposable {
    return this[historySymbol].onChangeState(func)
  }

  /**
   * Listen to history cursor change events
   * @param func
   * @returns
   */
  onChangeCursor(func: () => any): IPublicTypeDisposable {
    return this[historySymbol].onChangeCursor(func)
  }
}
