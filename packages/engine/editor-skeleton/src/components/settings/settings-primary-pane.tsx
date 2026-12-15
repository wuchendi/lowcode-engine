import type {
  IDesigner,
  INode,
  ISettingField,
} from '@cdlab996/lowcode-designer'
import { Title } from '@cdlab996/lowcode-engine-core'
import { observer } from '@cdlab996/lowcode-shared/react'
import { createIcon, isSettingField } from '@cdlab996/lowcode-utils'
import { shallowRef } from '@vue/reactivity'
import { Breadcrumb, Tabs } from 'antd'
import classNames from 'classnames'
import type { ReactElement } from 'react'
import { Component } from 'react'
import { SkeletonContext } from '../../context'
import { intl } from '../../locale'
import { StageBox } from '../stage-box'
import { SettingsMain } from './main'
import { SettingsPane } from './settings-pane'

interface ISettingsPrimaryPaneProps {
  designer: IDesigner
  config?: any
}

export class SettingsPrimaryPane extends Component<ISettingsPrimaryPaneProps> {
  private main = new SettingsMain(this.props.designer)

  private readonly _activeKey = shallowRef<any | undefined>()

  private dispose?: () => void

  componentDidMount() {
    const { config, events } = this.props.designer
    this.dispose = events.on('designer.selection.change', () => {
      if (!config.get('stayOnTheSameSettingTab', false)) {
        this._activeKey.value = null
      }
    })
  }

  componentWillUnmount() {
    this.dispose?.()
    this.main.purge()
  }

  renderBreadcrumb() {
    const { settings, designer } = this.main
    const { config, events } = designer
    const shouldIgnoreRoot = config.get('designMode') === 'live'
    if (!settings) {
      return null
    }
    if (settings.isMultiple) {
      return (
        <div className="lc-settings-navigator">
          {createIcon(settings.componentMeta?.icon, {
            className: 'lc-settings-navigator-icon',
          })}
          <div style={{ marginLeft: '5px' }}>
            <Title title={settings.componentMeta!.title} />
            <span> x {settings.nodes.length}</span>
          </div>
        </div>
      )
    }

    const current = designer.currentSelection?.getNodes()?.[0]
    let node: INode | null = settings.first
    const focusNode = node?.document?.focusNode

    const items: { key: string; title: ReactElement }[] = []
    let l = 3
    while (l-- > 0 && node) {
      const _node = node
      // dirty code: should remove
      if (shouldIgnoreRoot && node.isRoot()) {
        break
      }
      if (focusNode && node.contains(focusNode)) {
        l = 0
      }
      const props =
        l === 2
          ? {}
          : {
              onMouseOver: hoverNode.bind(null, _node, true),
              onMouseOut: hoverNode.bind(null, _node, false),
              onClick: () => {
                if (!_node) {
                  return
                }
                selectNode.call(null, _node)
                const getName = (node: any) => {
                  const npm = node?.componentMeta?.npm
                  return (
                    [npm?.package, npm?.componentName]
                      .filter((item) => !!item)
                      .join('-') ||
                    node?.componentMeta?.componentName ||
                    ''
                  )
                }
                const selected = getName(current)
                const target = getName(_node)
                events.emit('skeleton.settingsPane.Breadcrumb', {
                  selected,
                  target,
                })
              },
            }
      items.unshift({
        key: node.id,
        title: (
          <span className="lc-settings-breadcrumb-item" {...props}>
            <Title title={node.title} />
          </span>
        ),
      })
      node = node.parent
    }

    return (
      <div className="lc-settings-navigator">
        {createIcon(this.main.componentMeta?.icon, {
          className: 'lc-settings-navigator-icon',
          class: 'lc-settings-navigator-icon',
        })}
        <Breadcrumb className="lc-settings-node-breadcrumb" items={items} />
      </div>
    )
  }

  render() {
    const { settings } = this.main
    const { config, events } = this.props.designer
    if (!settings || !settings.first) {
      // No node selected: prompt to select one, or show the root node settings
      return (
        <div className="lc-settings-main">
          <div className="lc-settings-notice">
            <p>{intl('Please select a node in canvas')}</p>
          </div>
        </div>
      )
    }

    // The node is locked and container props are not settable after locking
    if (settings.isLocked && !config.get('enableLockedNodeSetting', false)) {
      return (
        <div className="lc-settings-main">
          <div className="lc-settings-notice">
            <p>{intl('Current node is locked')}</p>
          </div>
        </div>
      )
    }
    if (Array.isArray(settings.items) && settings.items.length === 0) {
      return (
        <div className="lc-settings-main">
          <div className="lc-settings-notice">
            <p>{intl('No config found for this type of component')}</p>
          </div>
        </div>
      )
    }

    if (!settings.isSameComponent) {
      // TODO: future support for editing the intersection of setting items
      return (
        <div className="lc-settings-main">
          <div className="lc-settings-notice">
            <p>{intl('Please select same kind of components')}</p>
          </div>
        </div>
      )
    }

    const { items } = settings
    if (
      items.length > 5 ||
      items.some((item) => !isSettingField(item) || !item.isGroup)
    ) {
      return (
        <div className="lc-settings-main">
          {this.renderBreadcrumb()}
          <div className="lc-settings-body">
            <SkeletonContext.Consumer>
              {(skeleton) => {
                if (skeleton) {
                  return (
                    <StageBox
                      skeleton={skeleton}
                      target={settings}
                      key={settings.id}
                    >
                      <SettingsPane target={settings} usePopup={false} />
                    </StageBox>
                  )
                }
                return null
              }}
            </SkeletonContext.Consumer>
          </div>
        </div>
      )
    }

    let matched = false
    const tabs = (items as ISettingField[]).map((field) => {
      if (this._activeKey.value === field.name) {
        matched = true
      }
      return {
        key: field.name as string,
        className: 'lc-settings-tab-pane',
        label: <Title title={field.title} />,
        children: (
          <SkeletonContext.Consumer>
            {(skeleton) => {
              if (skeleton) {
                return (
                  <StageBox skeleton={skeleton} target={field} key={field.id}>
                    <SettingsPane
                      target={field}
                      key={field.id}
                      usePopup={false}
                    />
                  </StageBox>
                )
              }
              return null
            }}
          </SkeletonContext.Consumer>
        ),
      }
    })
    const activeKey = matched
      ? this._activeKey.value
      : (items[0] as ISettingField).name

    const className = classNames('lc-settings-main', {
      'lc-settings-hide-tabs':
        items.length === 1 &&
        config.get('hideSettingsTabsWhenOnlyOneItem', false),
    })
    return (
      <div className={className}>
        {this.renderBreadcrumb()}
        <Tabs
          className="lc-settings-tabs"
          activeKey={activeKey}
          animated={false}
          items={tabs}
          onChange={(tabKey) => {
            this._activeKey.value = tabKey
          }}
          onTabClick={(tabKey) => {
            const field = (items as ISettingField[]).find(
              (item) => item.name === tabKey,
            )
            events.emit('skeleton.settingsPane.change', {
              name: field?.name,
              title: field?.title,
            })
          }}
        />
      </div>
    )
  }
}
observer(SettingsPrimaryPane)

function hoverNode(node: INode, flag: boolean) {
  node.hover(flag)
}

function selectNode(node: INode) {
  node?.select()
}
