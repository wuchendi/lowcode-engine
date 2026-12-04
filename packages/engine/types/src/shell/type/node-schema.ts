import type {
  IPublicTypeCompositeValue,
  IPublicTypeNodeData,
  IPublicTypePropsMap,
} from './'

// converted to the jsx returned by the render function of a React class in a .jsx file
/**
 * Base building protocol - a single component tree node
 */
export interface IPublicTypeNodeSchema {
  id?: string

  /**
   * Component name; required, capitalized
   */
  componentName: string

  /**
   * Component props
   */
  props?: {
    children?: IPublicTypeNodeData | IPublicTypeNodeData[]
  } & IPublicTypePropsMap // | PropsList;

  /**
   * Render condition
   */
  condition?: IPublicTypeCompositeValue

  /**
   * Loop data
   */
  loop?: IPublicTypeCompositeValue

  /**
   * Loop item and index names, e.g. ["item", "index"]
   */
  loopArgs?: [string, string]

  /**
   * Children
   */
  children?: IPublicTypeNodeData | IPublicTypeNodeData[]

  /**
   * Whether it is locked
   */
  isLocked?: boolean

  // @todo
  // ------- future support -----
  conditionGroup?: string
  title?: string
  ignore?: boolean
  locked?: boolean
  hidden?: boolean

  /** @experimental internal use in edit mode */
  __ctx?: any
}
