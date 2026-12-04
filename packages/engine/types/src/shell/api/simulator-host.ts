import type { IPublicModelNode, IPublicModelSimulatorRender } from '../model'

export interface IPublicApiSimulatorHost {
  /**
   * Get the contentWindow
   * @experimental unstable api, pay extra caution when trying to use it
   */
  get contentWindow(): Window | undefined

  /**
   * Get the contentDocument
   * @experimental unstable api, pay extra caution when trying to use it
   */
  get contentDocument(): Document | undefined

  /**
   * @experimental unstable api, pay extra caution when trying to use it
   */
  get renderer(): IPublicModelSimulatorRender | undefined

  /**
   * set config for simulator host, eg. device locale and so on.
   * @param key
   * @param value
   */
  set(key: string, value: any): void

  /**
   * set config value by key
   * @param key
   * @returns
   */
  get(key: string): any

  /**
   * scroll to specific node
   * @param node
   * @since v1.1.0
   */
  scrollToNode(node: IPublicModelNode): void

  /**
   * make simulator render again
   */
  rerender(): void
}
