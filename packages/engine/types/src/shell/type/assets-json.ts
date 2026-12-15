import type {
  IPublicTypeComponentDescription,
  IPublicTypeComponentSort,
  IPublicTypeNpmInfo,
  IPublicTypePackage,
  IPublicTypeRemoteComponentDescription,
} from './'

/**
 * Assets protocol
 */

export interface IPublicTypeAssetsJson {
  /**
   * Assets protocol version
   */
  version: string
  /**
   * Package list; external and package are similar concepts and are merged here
   */
  packages?: IPublicTypePackage[]
  /**
   * Description list of all components
   */
  components: Array<
    IPublicTypeComponentDescription | IPublicTypeRemoteComponentDescription
  >
  /**
   * Describes the tabs and categories of the component panel
   */
  sort?: IPublicTypeComponentSort
  /**
   * Utils the schemas may use
   */
  utils?: Array<{
    name: string
    type?: 'npm' | 'function'
    npm?: IPublicTypeNpmInfo
  }>
}
