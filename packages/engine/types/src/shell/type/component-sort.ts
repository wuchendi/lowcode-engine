/**
 * Describes the tabs and categories of the component panel
 */

export interface IPublicTypeComponentSort {
  /**
   * Tabs of the component panel and their order, e.g. ["Featured", "Basic"]
   */
  groupList?: string[]
  /**
   * Sections under the same tab are split by category, ordered by categoryList
   */
  categoryList?: string[]
}
