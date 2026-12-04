import {
  computed,
  engineConfig,
  intl,
  makeObservable,
  observer,
} from '@cdlab996/lowcode-editor-core'
import type { IPublicTypeActionContentObject } from '@cdlab996/lowcode-types'
import {
  createIcon,
  isActionContentObject,
  isReactComponent,
} from '@cdlab996/lowcode-utils'
import { Tooltip } from 'antd'
import classNames from 'classnames'
import type { ComponentType, ReactNode } from 'react'
import {
  Component,
  cloneElement,
  createElement,
  Fragment,
  isValidElement,
} from 'react'
import type { INode, OffsetObserver } from '../../designer'
import type { ISimulatorHost } from '../../simulator'
import type { BuiltinSimulatorHost } from '../host'
import NodeSelector from '../node-selector'

export class BorderSelectingInstance extends Component<{
  observed: OffsetObserver
  highlight?: boolean
  dragging?: boolean
}> {
  componentWillUnmount() {
    this.props.observed.purge()
  }

  render() {
    const { observed, highlight, dragging } = this.props
    if (!observed.hasOffset) {
      return null
    }

    const { offsetWidth, offsetHeight, offsetTop, offsetLeft } = observed

    const style = {
      width: offsetWidth,
      height: offsetHeight,
      transform: `translate3d(${offsetLeft}px, ${offsetTop}px, 0)`,
    }

    const className = classNames('lc-borders lc-borders-selecting', {
      highlight,
      dragging,
    })

    const { hideSelectTools } = observed.node.componentMeta.advanced
    const hideComponentAction = engineConfig.get('hideComponentAction')

    if (hideSelectTools) {
      return null
    }

    return (
      <div className={className} style={style}>
        {!dragging && !hideComponentAction ? (
          <Toolbar observed={observed} />
        ) : null}
      </div>
    )
  }
}
observer(BorderSelectingInstance)

class Toolbar extends Component<{ observed: OffsetObserver }> {
  render() {
    const { observed } = this.props
    const { height, width } = observed.viewport!
    const BAR_HEIGHT = 20
    const MARGIN = 1
    const BORDER = 2
    const SPACE_HEIGHT = BAR_HEIGHT + MARGIN + BORDER
    const SPACE_MINIMUM_WIDTH = 160 // magic number, roughly the toolbar width
    let style: any
    // Compute the toolbar's top/bottom position
    if (observed.top > SPACE_HEIGHT) {
      style = {
        top: -SPACE_HEIGHT,
        height: BAR_HEIGHT,
      }
    } else if (observed.bottom! + SPACE_HEIGHT < height) {
      style = {
        bottom: -SPACE_HEIGHT,
        height: BAR_HEIGHT,
      }
    } else {
      style = {
        height: BAR_HEIGHT,
        top: Math.max(MARGIN, MARGIN - observed.top),
      }
    }
    // Compute the toolbar's left/right position
    if (SPACE_MINIMUM_WIDTH > observed.left + observed.width!) {
      style.left = Math.max(-BORDER, observed.left - width - BORDER)
    } else {
      style.right = Math.max(-BORDER, observed.right! - width - BORDER)
      style.justifyContent = 'flex-start'
    }
    const { node } = observed
    const actions: ReactNode[] = []
    node.componentMeta.availableActions.forEach((action) => {
      const { important = true, condition, content, name } = action
      if (node.isSlot() && (name === 'copy' || name === 'remove')) {
        // FIXME: need this?
        return
      }
      if (
        important &&
        (typeof condition === 'function'
          ? condition(node) !== false
          : condition !== false)
      ) {
        actions.push(createAction(content, name, node))
      }
    })
    return (
      <div className="lc-borders-actions" style={style}>
        {actions}
        <NodeSelector node={node} />
      </div>
    )
  }
}
observer(Toolbar)

function createAction(
  content: ReactNode | ComponentType<any> | IPublicTypeActionContentObject,
  key: string,
  node: INode,
) {
  if (isValidElement<{ key: string; node: INode }>(content)) {
    return cloneElement(content, { key, node })
  }
  if (isReactComponent(content)) {
    return createElement(content, { key, node })
  }
  if (isActionContentObject(content)) {
    const { action, title, icon } = content
    return (
      <Tooltip key={key} title={intl(title as ReactNode)}>
        <div
          className="lc-borders-action"
          onClick={() => {
            action && action(node.internalToShellNode()!)
            const editor = node.document?.designer.editor
            const npm = node?.componentMeta?.npm
            const selected =
              [npm?.package, npm?.componentName]
                .filter((item) => !!item)
                .join('-') ||
              node?.componentMeta?.componentName ||
              ''
            editor?.eventBus.emit('designer.border.action', {
              name: key,
              selected,
            })
          }}
        >
          {icon && createIcon(icon, { key, node: node.internalToShellNode() })}
        </div>
      </Tooltip>
    )
  }
  return null
}

export class BorderSelectingForNode extends Component<{
  host: ISimulatorHost
  node: INode
}> {
  constructor(props: {
    host: ISimulatorHost
    node: INode
  }) {
    super(props)
    makeObservable(this, {
      instances: computed,
    })
  }

  get host(): ISimulatorHost {
    return this.props.host
  }

  get dragging(): boolean {
    return this.host.designer.dragon.dragging
  }

  get instances() {
    return this.host.getComponentInstances(this.props.node)
  }

  render() {
    const { instances } = this
    const { node } = this.props
    const { designer } = this.host

    if (!instances || instances.length < 1) {
      return null
    }
    return (
      <Fragment key={node.id}>
        {instances.map((instance) => {
          const observed = designer.createOffsetObserver({
            node,
            instance,
          })
          if (!observed) {
            return null
          }
          return (
            <BorderSelectingInstance
              key={observed.id}
              dragging={this.dragging}
              observed={observed}
            />
          )
        })}
      </Fragment>
    )
  }
}
observer(BorderSelectingForNode)

export class BorderSelecting extends Component<{ host: BuiltinSimulatorHost }> {
  constructor(props: { host: BuiltinSimulatorHost }) {
    super(props)
    makeObservable(this, {
      selecting: computed,
    })
  }

  get host(): BuiltinSimulatorHost {
    return this.props.host
  }

  get dragging(): boolean {
    return this.host.designer.dragon.dragging
  }

  get selecting() {
    const doc = this.host.currentDocument
    if (!doc || doc.suspensed || this.host.liveEditing.editing) {
      return null
    }
    const { selection } = doc
    return this.dragging ? selection.getTopNodes() : selection.getNodes()
  }

  render() {
    const { selecting } = this
    if (!selecting || selecting.length < 1) {
      return null
    }

    return (
      <Fragment>
        {selecting.map((node) => (
          <BorderSelectingForNode
            key={node.id}
            host={this.props.host}
            node={node}
          />
        ))}
      </Fragment>
    )
  }
}
observer(BorderSelecting)
