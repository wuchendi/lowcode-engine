import { EyeInvisibleOutlined } from '@ant-design/icons'
import type {
  IPublicModelExclusiveGroup,
  IPublicModelNode,
  IPublicTypeDisposable,
} from '@cdlab996/lowcode-types'
import { IPublicEnumDragObjectType } from '@cdlab996/lowcode-types'
import { canClickNode, isFormEvent, isShaken } from '@cdlab996/lowcode-utils'
import type { TreeDataNode } from 'antd'
import { Tree as AntTree } from 'antd'
import classNames from 'classnames'
import type { MouseEvent as ReactMouseEvent } from 'react'
import { Component, createRef } from 'react'
import type { Tree } from '../controllers/tree'
import type TreeNode from '../controllers/tree-node'
import Insertion from './insertion'
import TreeTitle, { emitOutlineEvent } from './tree-title'

/** A row of the outline: a node, or a heading grouping nodes. */
interface OutlineRow extends TreeDataNode {
  key: string
  kind: 'node' | 'slots' | 'group' | 'modal'
  /** Unused: rows render through `titleRender`; set so no `title` attribute shows. */
  title: ''
  treeNode?: TreeNode
  /** The node a slots heading belongs to. */
  owner?: TreeNode
  group?: IPublicModelExclusiveGroup
  isModal?: boolean
  children?: OutlineRow[]
}

/** The node id of the row an event happened in. */
export function nodeIdOfTarget(
  target: Element | null,
  stop: Element,
): string | null {
  if (!target || !stop.contains(target)) return null
  const titled =
    target.closest('[data-id]') ??
    target.closest('.ant-tree-treenode')?.querySelector('[data-id]')
  if (!titled || !stop.contains(titled)) return null
  return (titled as HTMLElement).dataset.id || null
}

/** Hidden by the filter: neither the node nor a descendant matches. */
function filteredOut(treeNode: TreeNode) {
  const { filterWorking, matchChild, matchSelf } = treeNode.filterReult
  return filterWorking && !matchChild && !matchSelf
}

export default class TreeView extends Component<{ tree: Tree }> {
  private shell = createRef<HTMLDivElement>()

  private ignoreUpSelected = false

  private boostEvent?: MouseEvent

  private disposers: Array<IPublicTypeDisposable | undefined> = []

  componentDidMount() {
    const { tree } = this.props
    const doc = tree.pluginContext.project.currentDocument
    const update = () => this.forceUpdate()
    this.disposers.push(
      tree.onChange(update),
      doc?.onFocusNodeChanged(update),
      doc?.onImportSchema(update),
      doc?.selection?.onSelectionChange(update),
      doc?.detecting?.onDetectingChange(update),
      doc?.onDropLocationChanged(update),
    )
  }

  componentWillUnmount() {
    for (const dispose of this.disposers) dispose?.()
  }

  private getTreeNodeFromEvent(e: ReactMouseEvent) {
    const shell = this.shell.current
    if (!shell) return undefined
    const id = nodeIdOfTarget(e.target as Element, shell)
    return id ? this.props.tree.getTreeNodeById(id) : undefined
  }

  private hover(e: ReactMouseEvent) {
    const { project } = this.props.tree.pluginContext
    const detecting = project.currentDocument?.detecting
    if (detecting?.enable) return
    const node = this.getTreeNodeFromEvent(e)?.node
    node?.id && detecting?.capture(node.id)
  }

  private onClick = (e: ReactMouseEvent) => {
    if (this.ignoreUpSelected) {
      this.boostEvent = undefined
      return
    }
    if (this.boostEvent && isShaken(this.boostEvent, e.nativeEvent)) {
      this.boostEvent = undefined
      return
    }
    this.boostEvent = undefined
    // the switcher only expands
    if ((e.target as Element).closest('.ant-tree-switcher')) return
    const treeNode = this.getTreeNodeFromEvent(e)
    if (!treeNode) return
    const { node } = treeNode
    if (!canClickNode(node, e)) return

    const { project, event, canvas } = this.props.tree.pluginContext
    const doc = project.currentDocument
    const selection = doc?.selection
    const focusNode = doc?.focusNode
    const { id } = node
    const isMulti = e.metaKey || e.ctrlKey || e.shiftKey
    canvas.activeTracker?.track(node)
    if (
      isMulti &&
      focusNode &&
      !node.contains(focusNode) &&
      selection?.has(id)
    ) {
      if (!isFormEvent(e.nativeEvent)) selection.remove(id)
    } else {
      selection?.select(id)
      const selectedNode = selection?.getNodes()?.[0]
      const npm = selectedNode?.componentMeta?.npm
      const selected =
        [npm?.package, npm?.componentName].filter((item) => !!item).join('-') ||
        selectedNode?.componentMeta?.componentName ||
        ''
      event.emit('outlinePane.select', { selected })
    }
  }

  private onDoubleClick = (e: ReactMouseEvent) => {
    e.preventDefault()
    const treeNode = this.getTreeNodeFromEvent(e)
    if (!treeNode || treeNode.isRoot()) return
    if (!treeNode.expanded) {
      this.props.tree.expandAllDecendants(treeNode)
    } else {
      this.props.tree.collapseAllDecendants(treeNode)
    }
  }

  private onMouseDown = (e: ReactMouseEvent) => {
    this.boostEvent = undefined
    if (isFormEvent(e.nativeEvent)) return
    if ((e.target as Element).closest('.ant-tree-switcher')) return
    const treeNode = this.getTreeNodeFromEvent(e)
    if (!treeNode) return
    const { node } = treeNode
    if (!canClickNode(node, e)) return
    const { project, canvas } = this.props.tree.pluginContext
    const selection = project.currentDocument?.selection
    const focusNode = project.currentDocument?.focusNode
    const isMulti = e.metaKey || e.ctrlKey || e.shiftKey
    if (e.button === 0 && focusNode && !node.contains(focusNode)) {
      let nodes: IPublicModelNode[] = [node]
      this.ignoreUpSelected = false
      if (isMulti) {
        if (!selection?.has(node.id)) {
          canvas.activeTracker?.track(node)
          selection?.add(node.id)
          this.ignoreUpSelected = true
        }
        selection?.remove(focusNode.id)
        if (selection) nodes = selection.getTopNodes()
      } else if (selection?.has(node.id)) {
        nodes = selection.getTopNodes()
      }
      this.boostEvent = e.nativeEvent
      canvas.dragon?.boost(
        { type: IPublicEnumDragObjectType.Node, nodes },
        this.boostEvent,
      )
    }
  }

  private onMouseLeave = () => {
    this.props.tree.pluginContext.project.currentDocument?.detecting.leave()
  }

  /** The row of a node, with its slots, children and condition groups. */
  private row(treeNode: TreeNode, isModal = false): OutlineRow {
    const { node } = treeNode
    const children: OutlineRow[] = []
    if (!isModal && treeNode.expandable) {
      if (treeNode.hasSlots()) {
        children.push({
          key: `slots:${treeNode.nodeId}`,
          kind: 'slots',
          title: '',
          owner: treeNode,
          className: classNames('tree-node-slots-row', {
            'insertion-at-slots': treeNode.dropDetail?.focus?.type === 'slots',
          }),
          children: treeNode.slots.map((slot) => this.row(slot)),
        })
      }
      let group = null as OutlineRow | null
      for (const child of treeNode.children ?? []) {
        if (child.node.componentMeta?.isModal || filteredOut(child)) continue
        const { conditionGroup } = child.node
        if (!conditionGroup) {
          group = null
          children.push(this.row(child))
        } else {
          if (group?.group !== conditionGroup) {
            group = {
              key: `group:${conditionGroup.id}`,
              kind: 'group',
              title: '',
              group: conditionGroup,
              className: 'condition-group-row',
              children: [],
            }
            children.push(group)
          }
          group.children!.push(this.row(child))
        }
      }
    }
    return {
      key: treeNode.nodeId,
      kind: 'node',
      title: '',
      treeNode,
      isModal,
      className: classNames('tree-node', {
        hidden: treeNode.hidden,
        locked: treeNode.locked,
        detecting: treeNode.detecting,
        highlight: treeNode.isFocusingNode(),
        dropping: treeNode.dropDetail?.index != null,
        'condition-flow': node.conditionGroup != null,
        'is-root': treeNode.isRoot(),
      }),
      isLeaf: children.length === 0,
      children: children.length ? children : undefined,
    }
  }

  /** The modal nodes of the document, above the tree. */
  private modalRow(root: TreeNode): OutlineRow | null {
    const { project } = this.props.tree.pluginContext
    const rootNode = project.currentDocument?.root
    if (!rootNode || root.node !== rootNode) return null
    const modals = this.props.tree
      .getTreeNode(rootNode)
      .children?.filter((child) => child.node.componentMeta?.isModal)
    if (!modals?.length) return null
    return {
      key: 'modal',
      kind: 'modal',
      title: '',
      className: 'tree-node-modal-row',
      children: modals.map((modal) => this.row(modal, true)),
    }
  }

  private renderTitle = (row: OutlineRow) => {
    const { pluginContext } = this.props.tree
    const { Title } = pluginContext.commonUI
    switch (row.kind) {
      case 'slots':
        return (
          <div className="tree-node-slots" data-id={row.owner!.nodeId}>
            <Title title={pluginContext.intlNode('Slots') as never} />
          </div>
        )
      case 'group':
        return (
          <div
            className="condition-group-title"
            data-id={row.group!.firstNode?.id}
          >
            <Title title={row.group!.title} />
          </div>
        )
      case 'modal': {
        const manager = pluginContext.project.currentDocument?.modalNodesManager
        return (
          <div className="tree-node-modal-title">
            <span>{pluginContext.intlNode('Modal View')}</span>
            {manager?.getVisibleModalNode() ? (
              <EyeInvisibleOutlined
                onClick={(e) => {
                  e.stopPropagation()
                  manager.hideModalNodes()
                }}
              />
            ) : null}
          </div>
        )
      }
      default: {
        const treeNode = row.treeNode!
        return (
          <TreeTitle
            treeNode={treeNode}
            isModal={row.isModal}
            hidden={treeNode.hidden}
            locked={treeNode.locked}
          />
        )
      }
    }
  }

  render() {
    const { tree } = this.props
    const root = tree.root
    if (!root) return null

    const rootRow = this.row(root)
    const modal = this.modalRow(root)
    const rows = modal ? [modal, rootRow] : [rootRow]

    // headings stay open; nodes as the model says (or matched by the filter)
    const expandedKeys: string[] = []
    const collect = (list?: OutlineRow[]) => {
      for (const row of list ?? []) {
        const { treeNode } = row
        if (
          !treeNode ||
          treeNode.isRoot() ||
          treeNode.expanded ||
          (treeNode.filterReult.filterWorking &&
            treeNode.filterReult.matchChild)
        ) {
          expandedKeys.push(row.key)
        }
        collect(row.children)
      }
    }
    collect(rows)

    const selectedKeys =
      tree.pluginContext.project.currentDocument?.selection
        ?.getNodes()
        .map((node) => node.id) ?? []

    return (
      <div
        className="lc-outline-tree"
        ref={this.shell}
        onMouseDownCapture={this.onMouseDown}
        onMouseOver={(e) => this.hover(e)}
        onClick={this.onClick}
        onDoubleClick={this.onDoubleClick}
        onMouseLeave={this.onMouseLeave}
      >
        <AntTree<OutlineRow>
          blockNode
          virtual={false}
          motion={null}
          treeData={rows}
          expandedKeys={expandedKeys}
          selectedKeys={selectedKeys}
          titleRender={this.renderTitle}
          onExpand={(_keys, { node, expanded }) => {
            const { treeNode } = node as OutlineRow
            if (!treeNode) return
            emitOutlineEvent(
              tree.pluginContext.event,
              expanded ? 'expand' : 'collapse',
              treeNode,
            )
            treeNode.setExpanded(expanded)
          }}
        />
        <Insertion tree={tree} shell={this.shell} />
      </div>
    )
  }
}
