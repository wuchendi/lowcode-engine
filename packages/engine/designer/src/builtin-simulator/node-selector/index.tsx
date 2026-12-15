import { Title } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import { canClickNode } from '@cdlab996/lowcode-utils'
import { Dropdown } from 'antd'
import type { MouseEvent } from 'react'
import React from 'react'
import './index.css'

import type { INode } from '@cdlab996/lowcode-designer'

export interface IProps {
  node: INode
}

export interface IState {
  parentNodes: INode[]
}

type UnionNode = INode | null

export default class InstanceNodeSelector extends React.Component<
  IProps,
  IState
> {
  state: IState = {
    parentNodes: [],
  }

  componentDidMount() {
    const parentNodes = this.getParentNodes(this.props.node)
    this.setState({
      parentNodes: parentNodes ?? [],
    })
  }

  // Get the node's ancestors (at most 5 levels)
  getParentNodes = (node: INode) => {
    const parentNodes: any[] = []
    const focusNode = node.document?.focusNode

    if (!focusNode) {
      return null
    }

    if (node.contains(focusNode) || !focusNode.contains(node)) {
      return parentNodes
    }

    let currentNode: UnionNode = node

    while (currentNode && parentNodes.length < 5) {
      currentNode = currentNode.getParent()
      if (currentNode) {
        parentNodes.push(currentNode)
      }
      if (currentNode === focusNode) {
        break
      }
    }
    return parentNodes
  }

  onSelect = (node: INode) => (event: MouseEvent) => {
    if (!node) {
      return
    }

    const canClick = canClickNode(node.internalToShellNode()!, event)

    if (canClick && typeof node.select === 'function') {
      node.select()
      const editor = node.document?.designer.editor
      const npm = node?.componentMeta?.npm
      const selected =
        [npm?.package, npm?.componentName].filter((item) => !!item).join('-') ||
        node?.componentMeta?.componentName ||
        ''
      editor?.eventBus.emit('designer.border.action', {
        name: 'select',
        selected,
      })
    }
  }

  onMouseOver =
    (node: INode) =>
    (_: any, flag = true) => {
      if (node && typeof node.hover === 'function') {
        node.hover(flag)
      }
    }

  onMouseOut =
    (node: INode) =>
    (_: any, flag = false) => {
      if (node && typeof node.hover === 'function') {
        node.hover(flag)
      }
    }

  render() {
    const { node } = this.props
    return (
      <div className="instance-node-selector">
        <Dropdown
          placement="bottomLeft"
          menu={{
            items: this.state.parentNodes.map((node) => ({
              key: node.id,
              label: (
                <span
                  onMouseEnter={this.onMouseOver(node)}
                  onMouseLeave={this.onMouseOut(node)}
                >
                  <Title title={{ label: node.title, icon: node.icon }} />
                </span>
              ),
              onClick: ({ domEvent }) =>
                this.onSelect(node)(domEvent as MouseEvent),
            })),
          }}
        >
          <div className="instance-node-selector-current">
            <Title
              className="instance-node-selector-node-title"
              title={{
                label: node.title,
                icon: node.icon,
              }}
            />
          </div>
        </Dropdown>
      </div>
    )
  }
}
observer(InstanceNodeSelector)
