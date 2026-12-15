import { PluginContextToken } from '@cdlab996/lowcode-engine-core'
import type {
  IPublicApiMaterial,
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

/** The context menu of the nodes on the canvas, and of the page around it. */
export class ContextMenuActions {
  actions: IPublicTypeContextMenuAction[] = []

  private adjustLayout: AdjustMenuLayout = (actions) => actions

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
    const onPage = (event: MouseEvent) => this.open([], event)
    document.addEventListener('contextmenu', onPage)
    this.releases.push(
      () => document.removeEventListener('contextmenu', onPage),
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

  addMenuAction: IPublicApiMaterial['addContextMenuOption'] = (
    action: IPublicTypeContextMenuAction,
  ) => {
    this.actions.push({
      type: IPublicEnumContextMenuType.MENU_ITEM,
      ...action,
    })
  }

  removeMenuAction: IPublicApiMaterial['removeContextMenuOption'] = (
    name: string,
  ) => {
    const i = this.actions.findIndex((action) => action.name === name)
    if (i > -1) {
      this.actions.splice(i, 1)
    }
  }

  adjustMenuLayout: IPublicApiMaterial['adjustContextMenuLayout'] = (
    fn: AdjustMenuLayout,
  ) => {
    this.adjustLayout = fn
  }
}

export interface IContextMenuActions extends ContextMenuActions {}
