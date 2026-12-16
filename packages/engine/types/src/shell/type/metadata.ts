import type { DocumentNode } from '../model'
import type { ComponentAction, I18nData, PropType } from './'

/**
 * Nesting rule function
 */
export type NestingFilter = (testNode: any, currentNode: any) => boolean

/**
 * Nesting rules
 * Prevent invalid nesting, e.g. a inside a, FormField only inside Form, Column only inside Table
 */
export interface NestingRule {
  /**
   * Allowed children
   */
  childWhitelist?: string[] | string | RegExp | NestingFilter

  /**
   * Allowed parents
   */
  parentWhitelist?: string[] | string | RegExp | NestingFilter

  /**
   * Allowed descendants
   */
  descendantWhitelist?: string[] | string | RegExp | NestingFilter

  /**
   * Disallowed descendants
   */
  descendantBlacklist?: string[] | string | RegExp | NestingFilter

  /**
   * Allowed ancestors; can be used for area highlighting
   */
  ancestorWhitelist?: string[] | string | RegExp | NestingFilter
}

/**
 * Component capability config
 */
export interface ComponentConfigure {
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
  nestingRule?: NestingRule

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
  actions?: ComponentAction[]
}

// thinkof Array
/**
 * Config for Live Text Editing (when children is plain text, double-click to edit it in place)
 */
export interface LiveTextEditingConfig {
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
  propType?: PropType
  description?: string | I18nData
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
export interface Callbacks {
  // hooks
  onMouseDownHook?: (e: MouseEvent, currentNode: DocumentNode | null) => any
  onDblClickHook?: (e: MouseEvent, currentNode: DocumentNode | null) => any
  onClickHook?: (e: MouseEvent, currentNode: DocumentNode | null) => any
  // onLocateHook?: (e: any, currentNode: any) => any;
  // onAcceptHook?: (currentNode: any, locationData: any) => any;
  onMoveHook?: (currentNode: DocumentNode) => boolean
  // thinkof restricted dragging
  onHoverHook?: (currentNode: DocumentNode) => boolean

  /** Select hook; return false to make the component unselectable */
  onSelectHook?: (currentNode: DocumentNode) => boolean
  onChildMoveHook?: (
    childNode: DocumentNode,
    currentNode: DocumentNode,
  ) => boolean

  // events
  onNodeRemove?: (
    removedNode: DocumentNode | null,
    currentNode: DocumentNode | null,
  ) => void
  onNodeAdd?: (
    addedNode: DocumentNode | null,
    currentNode: DocumentNode | null,
  ) => void
  onSubtreeModified?: (currentNode: DocumentNode, options: any) => void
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
    currentNode: DocumentNode,
  ) => void
}
