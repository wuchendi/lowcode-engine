import type { IPublicTypeDisposable } from '../type'
import type { IPublicModelPreference } from './'

export interface IPublicModelEngineConfig {
  /**
   * check if config has certain key configed
   * @param key
   * @returns
   */
  has(key: string): boolean

  /**
   * get value by key
   * @param key
   * @param defaultValue
   * @returns
   */
  get(key: string, defaultValue?: any): any

  /**
   * set value for certain key
   * @param key
   * @param value
   */
  set(key: string, value: any): void

  /**
   * set multiple config key-values
   * @param config
   */
  setConfig(config: { [key: string]: any }): void

  /**
   * wait until value of certain key is set, will only be
   * triggered once.
   * @param key
   * @returns
   */
  onceGot(key: string): Promise<any>

  /**
   * set callback for event of value set for some key
   * this will be called each time the value is set
   * @param key
   * @param fn
   * @returns
   */
  onGot(key: string, fn: (data: any) => void): IPublicTypeDisposable

  /**
   * get global user preference manager, which can be use to store
   * user`s preference in user localstorage, such as a panel is pinned or not.
   * @returns {IPublicModelPreference}
   * @since v1.1.0
   */
  getPreference(): IPublicModelPreference
}
