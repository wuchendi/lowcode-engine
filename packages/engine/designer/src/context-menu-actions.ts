import { HostToken, PluginContextToken } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicTypeContextMenuAction,
  IPublicTypeContextMenuItem,
} from '@cdlab996/lowcode-types'
import { IPublicEnumContextMenuType } from '@cdlab996/lowcode-types'
import {
  createContextMenu,
  parseContextMenuAsItems,
  parseContextMenuProperties,
} from '@cdlab996/lowcode-utils'
import type { IDesigner, INode } from './designer'

type AdjustMenuLayout = (
  actions: IPublicTypeContextMenuItem[],
) => IPublicTypeContextMenuItem[]

/** The context menu of the nodes on the canvas, and of the engine around it. */
export class ContextMenuActions {
  /** What changes the list of items, in the order it was registered */
  private readonly changes = new Set<
    (actions: IPublicTypeContextMenuAction[]) => IPublicTypeContextMenuAction[]
  >()

  private readonly layouts = new Set<AdjustMenuLayout>()

  private enabled = false

  private releases: (() => void)[] = []

  private readonly unwatch: () => void

  constructor(private readonly designer: IDesigner) {
    this.unwatch = designer.config.onGot('enableContextMenu', (enable) => {
      if (this.enabled === Boolean(enable)) return
      this.enabled = Boolean(enable)
      this.release()
      if (enable) this.listen()
    })
  }

  get actions(): IPublicTypeContextMenuAction[] {
    let actions: IPublicTypeContextMenuAction[] = []
    for (const change of this.changes) actions = change(actions)
    return actions
  }

  adjustLayout(items: IPublicTypeContextMenuItem[]) {
    for (const layout of this.layouts) items = layout(items)
    return items
  }

  private release() {
    for (const release of this.releases.splice(0)) release()
  }

  dispose() {
    this.unwatch()
    this.release()
  }

  handleContextMenu = (nodes: INode[], event: MouseEvent) => {
    const { left, top } = this.designer.project.simulator?.viewport.bounds ?? {
      left: 0,
      top: 0,
    }
    this.open(nodes, event, [left, top])
  }

  private open(nodes: INode[], event: MouseEvent, offset?: [number, number]) {
    const { services, shellModelFactory } = this.designer
    event.stopPropagation()
    event.preventDefault()

    let close: Function | undefined
    const options = {
      nodes: nodes.map((node) => shellModelFactory.createNode(node)!),
      destroy: () => close?.(),
      pluginContext: services.get(PluginContextToken),
    }
    const menus: IPublicTypeContextMenuItem[] = parseContextMenuProperties(
      this.actions,
      { ...options, event },
    )
    if (!menus.length) return
    close = createContextMenu(
      parseContextMenuAsItems(this.adjustLayout(menus), options),
      { event, offset },
    )
  }

  private listen() {
    const { designer } = this
    const onEngine = (event: MouseEvent) => this.open([], event)
    this.releases.push(
      designer.services.get(HostToken).on('contextmenu', onEngine),
      designer.events.on(
        'designer.builtinSimulator.contextmenu',
        ({
          node,
          originalEvent,
        }: {
          node: INode
          originalEvent: MouseEvent
        }) => {
          // If the right-clicked node is not in the current selection, select it
          if (!designer.currentSelection?.has(node.id)) {
            designer.currentSelection?.select(node.id)
          }
          this.handleContextMenu(
            designer.currentSelection?.getNodes() ?? [],
            originalEvent,
          )
        },
      ),
    )
  }

  addMenuAction(action: IPublicTypeContextMenuAction) {
    return register(this.changes, (actions) => [
      ...actions,
      { type: IPublicEnumContextMenuType.MENU_ITEM, ...action },
    ])
  }

  removeMenuAction(name: string) {
    return register(this.changes, (actions) =>
      actions.filter((action) => action.name !== name),
    )
  }

  adjustMenuLayout(layout: AdjustMenuLayout) {
    return register(this.layouts, (items) => layout(items))
  }
}

function register<T>(set: Set<T>, item: T) {
  set.add(item)
  return () => {
    set.delete(item)
  }
}

export interface IContextMenuActions extends ContextMenuActions {}
