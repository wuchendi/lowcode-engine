import type { IPublicTypeDisposable } from '../type'

export interface IPublicApiEvent {
  /**
   * add monitor to a event
   * @param event event name
   * @param listener event callback
   */
  on(event: string, listener: (...args: any[]) => void): IPublicTypeDisposable

  /**
   * add monitor to a event
   * @param event event name
   * @param listener event callback
   */
  prependListener(
    event: string,
    listener: (...args: any[]) => void,
  ): IPublicTypeDisposable

  /**
   * cancel a monitor from a event
   * @param event event name
   * @param listener event callback
   */
  off(event: string, listener: (...args: any[]) => void): void

  /**
   * emit a message for a event
   * @param event event name
   * @param args event arguments
   * @returns
   */
  emit(event: string, ...args: any[]): void
}
