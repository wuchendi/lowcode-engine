import type { ComponentType, ReactElement } from 'react'
import type { DocumentNode } from '../model'
import type { Callbacks, LiveTextEditingConfig, NodeData } from './'

/**
 * Advanced feature config
 */
export interface Advanced {
  /**
   * callbacks/hooks which can be used to do
   * things on some special ocations like onNodeAdd or onResize
   */
  callbacks?: Callbacks

  /**
   * Children automatically added when dropped into a container
   */
  initialChildren?: NodeData[] | ((target: DocumentNode) => NodeData[])

  /**
   * Style and position: a handle must carry a clear marker for event routing, or claim exclusive event mode itself
   * NWSE lets the engine compute the position; a ReactElement must control its own initial position
   *
   * Configures the style and content of the component resize handles in the designer
   * - highlight the handle on hover
   * - request exclusive mode on mousedown
   * - on dragstart, request generic resizing control and the HUD
   * - on drag, compute and apply the effect and update the handle position
   */
  getResizingHandlers?: (currentNode: any) =>
    | Array<{
        type: 'N' | 'W' | 'S' | 'E' | 'NW' | 'NE' | 'SE' | 'SW'
        content?: ReactElement
        propTarget?: string
        appearOn?: 'mouse-enter' | 'mouse-hover' | 'selected' | 'always'
      }>
    | ReactElement[]

  /**
   * Whether this is an absolute-layout container; not in the spec yet
   * @experimental not in spec yet
   */
  isAbsoluteLayoutContainer?: boolean

  /**
   * hide bem tools when selected
   * @experimental not in spec yet
   */
  hideSelectTools?: boolean

  /**
   * Live Text Editing: when children is plain text, double-click to edit it in place
   * @experimental not in spec yet
   */
  liveTextEditing?: LiveTextEditingConfig[]

  /**
   * TODO: add docs
   * @experimental not in spec yet
   */
  view?: ComponentType<any>
}
