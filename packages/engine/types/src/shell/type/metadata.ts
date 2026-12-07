import type { IPublicModelNode } from '../model'
import type {
  IPublicTypeComponentAction,
  IPublicTypeI18nData,
  IPublicTypePropType,
} from './'

/**
 * Nesting rule function
 */
export type IPublicTypeNestingFilter = (
  testNode: any,
  currentNode: any,
) => boolean

/**
 * Nesting rules
 * Prevent invalid nesting, e.g. a inside a, FormField only inside Form, Column only inside Table
 */
export interface IPublicTypeNestingRule {
  /**
   * Allowed children
   */
  childWhitelist?: string[] | string | RegExp | IPublicTypeNestingFilter

  /**
   * Allowed parents
   */
  parentWhitelist?: string[] | string | RegExp | IPublicTypeNestingFilter

  /**
   * Allowed descendants
   */
  descendantWhitelist?: string[] | string | RegExp | IPublicTypeNestingFilter

  /**
   * Disallowed descendants
   */
  descendantBlacklist?: string[] | string | RegExp | IPublicTypeNestingFilter

  /**
   * Allowed ancestors; can be used for area highlighting
   */
  ancestorWhitelist?: string[] | string | RegExp | IPublicTypeNestingFilter
}

/**
 * Component capability config
 */
export interface IPublicTypeComponentConfigure {
  /**
   * Whether this is a container component
   */
  isContainer?: boolean

  /**
   * A container the Vue canvas renders no placeholder into when it is empty: the component reads every child as data, or shows something else without children
   */
  noPlaceholder?: boolean

  /**
   * Whether the component has an overlay; an overlay dropped into the designer covers the canvas, so extra interaction is needed to avoid blocking it
   */
  isModal?: boolean

  /**
   * Whether a rendered root node exists
   */
  isNullNode?: boolean

  /**
   * Component tree description
   */
  descriptor?: string

  /**
   * Nesting rules: prevent invalid nesting
   * e.g. a inside a, FormField only inside Form, Column only inside Table
   */
  nestingRule?: IPublicTypeNestingRule

  /**
   * Whether this is a minimal render unit
   * Components inside a minimal render unit render and update from the unit's root node. With nested units, rendering starts from the outermost one.
   */
  isMinimalRenderUnit?: boolean

  /**
   * cssSelector of the component selection box
   */
  rootSelector?: string

  /**
   * Disabled behaviors: `'copy'`, `'move'`, `'remove'`, or an array of them
   */
  disableBehaviors?: string[] | string

  /**
   * Detailed config for the actions above
   */
  actions?: IPublicTypeComponentAction[]
}

// thinkof Array
/**
 * Config for Live Text Editing (when children is plain text, double-click to edit it in place)
 */
export interface IPublicTypeLiveTextEditingConfig {
  /**
   * @todo add docs
   */
  propTarget: string

  /**
   * @todo add docs
   */
  selector?: string

  /**
   * Edit mode: plain text | paragraph | article (defaults to plain text, without a floating toolbar)
   * @default 'plaintext'
   */
  mode?: 'plaintext' | 'paragraph' | 'article'

  /**
   * Read content from contentEditable and set it to the prop
   */
  onSaveContent?: (content: string, prop: any) => any
}

export type ConfigureSupportEvent = string | ConfigureSupportEventConfig

export interface ConfigureSupportEventConfig {
  name: string
  propType?: IPublicTypePropType
  description?: string | IPublicTypeI18nData
  template?: string
}

/**
 * Common extension panel support config
 */
export interface ConfigureSupport {
  /**
   * Supported events
   */
  events?: ConfigureSupportEvent[]

  /**
   * Supports className
   */
  className?: boolean

  /**
   * Supports style
   */
  style?: boolean

  /**
   * Supports lifecycles
   */
  lifecycles?: any[]

  // general?: boolean;
  /**
   * Supports loops
   */
  loop?: boolean

  /**
   * Supports conditional rendering
   */
  condition?: boolean
}

/**
 * handleResizing
 */

/**
 * Callbacks that capture events emitted by the engine, e.g. onNodeAdd, onResize
 */
export interface IPublicTypeCallbacks {
  // hooks
  onMouseDownHook?: (e: MouseEvent, currentNode: IPublicModelNode | null) => any
  onDblClickHook?: (e: MouseEvent, currentNode: IPublicModelNode | null) => any
  onClickHook?: (e: MouseEvent, currentNode: IPublicModelNode | null) => any
  // onLocateHook?: (e: any, currentNode: any) => any;
  // onAcceptHook?: (currentNode: any, locationData: any) => any;
  onMoveHook?: (currentNode: IPublicModelNode) => boolean
  // thinkof restricted dragging
  onHoverHook?: (currentNode: IPublicModelNode) => boolean

  /** Select hook; return false to make the component unselectable */
  onSelectHook?: (currentNode: IPublicModelNode) => boolean
  onChildMoveHook?: (
    childNode: IPublicModelNode,
    currentNode: IPublicModelNode,
  ) => boolean

  // events
  onNodeRemove?: (
    removedNode: IPublicModelNode | null,
    currentNode: IPublicModelNode | null,
  ) => void
  onNodeAdd?: (
    addedNode: IPublicModelNode | null,
    currentNode: IPublicModelNode | null,
  ) => void
  onSubtreeModified?: (currentNode: IPublicModelNode, options: any) => void
  onResize?: (
    e: MouseEvent & {
      trigger: string
      deltaX?: number
      deltaY?: number
    },
    currentNode: any,
  ) => void
  onResizeStart?: (
    e: MouseEvent & {
      trigger: string
      deltaX?: number
      deltaY?: number
    },
    currentNode: any,
  ) => void
  onResizeEnd?: (
    e: MouseEvent & {
      trigger: string
      deltaX?: number
      deltaY?: number
    },
    currentNode: IPublicModelNode,
  ) => void
}
