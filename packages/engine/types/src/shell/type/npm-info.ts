/**
 * Full npm import description
 */
export interface IPublicTypeNpmInfo {
  /**
   * Source component name
   */
  componentName?: string
  /**
   * Source package name
   */
  package: string
  /**
   * Source package version
   */
  version?: string
  /**
   * Whether to destructure
   */
  destructuring?: boolean
  /**
   * Source component name
   */
  exportName?: string
  /**
   * Sub-component name
   */
  subName?: string
  /**
   * Component path
   */
  main?: string
}
