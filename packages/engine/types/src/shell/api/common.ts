import type { ReactElement, ReactNode } from 'react'
import type { IPublicEnumTransitionType } from '../enum'
import type { IPublicTypeI18nData, IPublicTypeNodeSchema } from '../type'

export interface IPublicApiCommonUtils {
  /**
   * check if data is valid NodeSchema
   *
   * @param {*} data
   * @returns {boolean}
   */
  isNodeSchema(data: any): boolean

  /**
   * check if e is a form event
   * @param {(KeyboardEvent | MouseEvent)} e
   * @returns {boolean}
   */
  isFormEvent(e: KeyboardEvent | MouseEvent): boolean

  /**
   * get node schema from a larger schema with node id
   * @param {IPublicTypeNodeSchema} schema
   * @param {string} nodeId
   * @returns {(IPublicTypeNodeSchema | undefined)}
   */
  getNodeSchemaById(
    schema: IPublicTypeNodeSchema,
    nodeId: string,
  ): IPublicTypeNodeSchema | undefined

  // TODO: add comments
  getConvertedExtraKey(key: string): string

  // TODO: add comments
  getOriginalExtraKey(key: string): string

  /**
   * excute something in a transaction for performence
   *
   * @param {() => void} fn
   * @param {IPublicEnumTransitionType} type
   * @since v1.0.16
   */
  executeTransaction(fn: () => void, type: IPublicEnumTransitionType): void

  /**
   * i18n tools
   *
   * @param {(string | object)} instance
   * @returns {{
   *     intlNode(id: string, params?: object): ReactNode;
   *     intl(id: string, params?: object): string;
   *     getLocale(): string;
   *     setLocale(locale: string): void;
   *   }}
   * @since v1.0.17
   */
  createIntl(instance: string | object): {
    intlNode(id: string, params?: object): ReactNode
    intl(id: string, params?: object): string
    getLocale(): string
    setLocale(locale: string): void
  }

  /**
   * i18n conversion method
   */
  intl(
    data: IPublicTypeI18nData | string | undefined | ReactElement,
    params?: object,
  ): string

  /** The designer locale (`zh-CN`, `en-US`). */
  getLocale(): string

  /** Switches the designer locale. */
  setLocale(locale: string): void

  /** Calls `fn` on every locale change; returns the function unsubscribing. */
  onChangeLocale(fn: (locale: string) => void): () => void
}
export interface IPublicApiCommon {
  get utils(): IPublicApiCommonUtils
}
