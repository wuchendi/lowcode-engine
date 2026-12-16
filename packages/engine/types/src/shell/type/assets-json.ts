import type {
  ComponentDescription,
  ComponentSort,
  NpmInfo,
  Package,
  RemoteComponentDescription,
} from './'

/**
 * Assets protocol
 */

export interface AssetsJson {
  /**
   * Assets protocol version
   */
  version: string
  /**
   * Package list; external and package are similar concepts and are merged here
   */
  packages?: Package[]
  /**
   * Description list of all components
   */
  components: Array<ComponentDescription | RemoteComponentDescription>
  /**
   * Describes the tabs and categories of the component panel
   */
  sort?: ComponentSort
  /**
   * Utils the schemas may use
   */
  utils?: Array<{
    name: string
    type?: 'npm' | 'function'
    npm?: NpmInfo
  }>
}
