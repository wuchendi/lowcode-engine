import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { isFormEvent } from '@cdlab996/lowcode-utils'
import type { IDesigner } from '../designer'
import { isShaken } from '../designer'
import type { INode } from '../document'
import { isLowCodeComponent } from '../document'
import type { IProject } from '../project'
import type { CanvasInstances } from './instances'
import type { LiveEditing } from './live-editing/live-editing'
import { getClosestClickableNode } from './utils/clickable'
import { trackingName } from './utils/tracking-name'

/** What the events of the canvas act on. */
export interface CanvasEventsContext {
  readonly designer: IDesigner
  readonly project: IProject
  readonly instances: CanvasInstances
  readonly liveEditing: LiveEditing
  readonly designMode: 'live' | 'design'
}

/**
 * Listens to the document of a frame: the designer selects, drags and edits
 * what the pointer is on, and the components get few of the events.
 */
export function listenToCanvas(
  iframe: HTMLIFrameElement,
  context: CanvasEventsContext,
) {
  const document = iframe.contentDocument!
  listenToPress(document, context)
  listenToClick(document, iframe, context)
  listenToHover(document, context)
  listenToDoubleClick(document, context)
  listenToContextMenu(document, context)
}

/** A press selects a node, or starts to drag the selected ones. */
function listenToPress(doc: Document, context: CanvasEventsContext) {
  const { designer, project, instances, liveEditing } = context
  const { dragon, activeTracker } = designer

  const onMouseDown = (down: MouseEvent) => {
    // Popups of the designer close on a press in its own document
    document.dispatchEvent(new Event('mousedown'))
    const documentModel = project.currentDocument
    if (liveEditing.editing || !documentModel) return
    const live = context.designMode === 'live'
    if (live && !down.metaKey) return

    const target = down.target as Element | null
    // A label would move the focus away from the text being edited
    target?.removeAttribute('for')
    const { selection, focusNode } = documentModel
    const found = instances.at(target)
    const node = getClosestClickableNode(found?.node || focusNode, down)
    if (!node) return
    node.componentMeta.advanced.callbacks?.onMouseDownHook?.(
      down,
      node.internalToShellNode(),
    )

    const rglNode = node.getParent()
    const inGrid = !!rglNode?.isRGLContainer
    if (inGrid) {
      // The grid resizes the tile itself
      if (target?.classList.contains('react-resizable-handle')) return
      dragon.emitter.emit('rgl.switch', { action: 'start', rglNode })
    } else {
      // No focus and no native drag in the canvas
      down.stopPropagation()
      down.preventDefault()
    }
    // The tiles of a grid are selected one by one
    const multiple = !inGrid && !live && (down.metaKey || down.ctrlKey)
    const track = () => activeTracker.track({ node, instance: found?.instance })

    const onMouseUp = (up: MouseEvent) => {
      doc.removeEventListener('mouseup', onMouseUp, true)
      dragon.emitter.emit('rgl.switch', { action: 'end', rglNode })
      if (isShaken(down, up) && !inGrid) return
      track()
      if (
        multiple &&
        focusNode &&
        !node.contains(focusNode) &&
        selection.has(node.id)
      ) {
        selection.remove(node.id)
        return
      }
      if (focusNode) {
        // Not the page itself in live mode, but the first node in it
        const first = live && node.isPage() && node.getChildren()?.get(0)
        const id = first ? first.getId() : node.id
        selection.select(node.contains(focusNode) ? focusNode.id : id)
      }
      designer.events.emit('designer.builtinSimulator.select', {
        selected: trackingName(node),
      })
    }

    if (down.button === 0 && focusNode && !node.contains(focusNode)) {
      const adds = multiple && !selection.has(node.id)
      if (adds) {
        track()
        selection.add(node.id)
      }
      if (multiple) selection.remove(focusNode.id)
      const nodes: INode[] =
        multiple || selection.containsNode(node, true)
          ? selection.getTopNodes()
          : [node]
      dragon.boost(
        { type: IPublicEnumDragObjectType.Node, nodes },
        down,
        inGrid ? rglNode : undefined,
      )
      // Selected already
      if (adds) return
    }
    doc.addEventListener('mouseup', onMouseUp, true)
  }
  doc.addEventListener('mousedown', onMouseDown, true)
}

/** Components which would take a click for themselves */
const ignoredSelectors = [
  // form controls of the Ant Design materials (antd, ant-design-vue)
  '.ant-input',
  '.ant-input-affix-wrapper',
  '.ant-input-number',
  '.ant-select',
  '.ant-picker',
  '.ant-checkbox-wrapper',
  '.ant-radio-wrapper',
  '.ant-segmented',
  '.ant-slider',
  '.ant-rate',
  '.ant-switch',
  '.ant-upload',
  '.ant-picker-calendar',
  '.editor-container', // rich text component
]

function listenToClick(
  doc: Document,
  iframe: HTMLIFrameElement,
  { designer }: CanvasEventsContext,
) {
  const onClick = (e: MouseEvent) => {
    // Popups of the designer close on a click in its own document
    iframe.dispatchEvent(new Event('click', { bubbles: true }))
    const customize = designer.config.get('customizeIgnoreSelectors')
    const selectors = customize?.([...ignoredSelectors], e) || ignoredSelectors
    if (
      (!customize && isFormEvent(e)) ||
      (e.target as Element | null)?.closest(selectors.join(','))
    ) {
      e.preventDefault()
      e.stopPropagation()
    }
  }
  doc.addEventListener('click', onClick, true)
}

function listenToHover(doc: Document, context: CanvasEventsContext) {
  const { designer, project, instances } = context
  const { detecting, dragon } = designer

  const keep = (e: Event) => {
    const passes = designer.config.get(
      'enableMouseEventPropagationInCanvas',
      false,
    )
    if (!passes || dragon.dragging) e.stopPropagation()
  }
  const onMouseOver = (e: MouseEvent) => {
    if (!detecting.enable || context.designMode !== 'design') return
    const node = instances.at(e.target as Element)?.node ?? null
    const focusNode = node?.document?.focusNode
    detecting.capture(focusNode && node!.contains(focusNode) ? focusNode : node)
    keep(e)
  }
  const onMouseLeave = () => {
    if (project.currentDocument) detecting.leave(project.currentDocument)
  }
  doc.addEventListener('mouseover', onMouseOver, true)
  doc.addEventListener('mouseleave', onMouseLeave, false)
  doc.addEventListener('mousemove', keep, true)
}

/** A double click edits a text in place. */
function listenToDoubleClick(
  doc: Document,
  { project, instances, liveEditing }: CanvasEventsContext,
) {
  const onDoubleClick = (event: MouseEvent) => {
    event.stopPropagation()
    event.preventDefault()
    const target = event.target as HTMLElement
    const found = instances.at(target)
    const node = found?.node || project.currentDocument?.focusNode
    if (!found || !node || isLowCodeComponent(node)) return
    const rootElement = instances
      .domNodes(found.instance, node.componentMeta.rootSelector)
      ?.find((item) => item?.contains(target)) as HTMLElement | undefined
    if (rootElement) liveEditing.apply({ node, rootElement, event })
  }
  doc.addEventListener('dblclick', onDoubleClick, true)
}

function listenToContextMenu(
  doc: Document,
  { designer, project, instances }: CanvasEventsContext,
) {
  doc.addEventListener('contextmenu', (originalEvent: MouseEvent) => {
    const found = instances.at(originalEvent.target as HTMLElement)
    const node = found?.node || project.currentDocument?.focusNode
    designer.events.emit('designer.builtinSimulator.contextmenu', {
      ...(found &&
        node && {
          selected: trackingName(node),
          ...found,
          instanceRect: instances.rect(found.instance),
        }),
      originalEvent,
    })
  })
}
