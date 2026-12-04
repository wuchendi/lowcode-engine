/* eslint-disable max-len */
import type * as GlobalEvent from '../../event'
import type { IPublicApiEvent } from '../api'
import type {
  IPublicTypeAssetsJson,
  IPublicTypeEditorGetOptions,
  IPublicTypeEditorGetResult,
  IPublicTypeEditorRegisterOptions,
  IPublicTypeEditorValueKey,
} from '../type'

/**
 * Typed emitter methods for an event map (event name -> listener signature).
 */
export type IPublicTypeTypedEventEmitter<
  Events extends Record<string, (...args: any[]) => any>,
> = {
  on<E extends keyof Events>(event: E, listener: Events[E]): () => void
  once<E extends keyof Events>(event: E, listener: Events[E]): () => void
  prependListener<E extends keyof Events>(
    event: E,
    listener: Events[E],
  ): () => void
  off<E extends keyof Events>(event: E, listener: Events[E]): void
  removeListener<E extends keyof Events>(event: E, listener: Events[E]): void
  emit<E extends keyof Events>(
    event: E,
    ...args: Parameters<Events[E]>
  ): boolean
  removeAllListeners(event?: keyof Events): void
}

export interface IPublicModelEditor
  extends IPublicTypeTypedEventEmitter<GlobalEvent.EventConfig> {
  get: <T = undefined, KeyOrType = any>(
    keyOrType: KeyOrType,
    opt?: IPublicTypeEditorGetOptions,
  ) => IPublicTypeEditorGetResult<T, KeyOrType> | undefined

  has: (keyOrType: IPublicTypeEditorValueKey) => boolean

  set: (key: IPublicTypeEditorValueKey, data: any) => void | Promise<void>

  /**
   * 获取 keyOrType 一次
   */
  onceGot: <T = undefined, KeyOrType extends IPublicTypeEditorValueKey = any>(
    keyOrType: KeyOrType,
  ) => Promise<IPublicTypeEditorGetResult<T, KeyOrType>>

  /**
   * 获取 keyOrType 多次
   */
  onGot: <T = undefined, KeyOrType extends IPublicTypeEditorValueKey = any>(
    keyOrType: KeyOrType,
    fn: (data: IPublicTypeEditorGetResult<T, KeyOrType>) => void,
  ) => () => void

  /**
   * 监听 keyOrType 变化
   */
  onChange: <T = undefined, KeyOrType extends IPublicTypeEditorValueKey = any>(
    keyOrType: KeyOrType,
    fn: (data: IPublicTypeEditorGetResult<T, KeyOrType>) => void,
  ) => () => void

  register: (
    data: any,
    key?: IPublicTypeEditorValueKey,
    options?: IPublicTypeEditorRegisterOptions,
  ) => void

  get eventBus(): IPublicApiEvent

  setAssets(assets: IPublicTypeAssetsJson): void
}
