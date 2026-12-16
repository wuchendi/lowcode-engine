import { CheckOutlined } from '@ant-design/icons'
import type {
  IPublicModelNode,
  IPublicTypeContextMenuAction,
  IPublicTypeContextMenuItem,
} from '@cdlab996/lowcode-types'
import { IPublicEnumContextMenuType } from '@cdlab996/lowcode-types'
import { Logger } from '@cdlab996/lowcode-utils'
import type { ConfigProviderProps, MenuProps } from 'antd'
import { ConfigProvider, Dropdown } from 'antd'
import classNames from 'classnames'
import React from 'react'
import { createRoot } from 'react-dom/client'
import { intl } from '../intl'
import { HelpTip } from './help-tip'
import './context-menu.css'

const logger = new Logger({ level: 'warn', bizName: 'utils' })

/** An item of the antd `Menu` of a context menu. */
export type ContextMenuItem = NonNullable<MenuProps['items']>[number]

const MAX_LEVEL = 2

interface IOptions {
  nodes?: IPublicModelNode[] | null
  destroy?: Function
}

const Tree = (props: {
  node?: IPublicModelNode | null
  children?: React.ReactNode
  options: IOptions
}) => {
  const { node } = props

  if (!node) {
    return <div className="engine-context-menu-tree-wrap">{props.children}</div>
  }

  const indent = node.zLevel * 8 + 32
  const style = {
    paddingLeft: indent,
    marginLeft: -indent,
    marginRight: -10,
    paddingRight: 10,
  }

  return (
    <Tree {...props} node={node.parent}>
      <div
        className="engine-context-menu-title"
        onClick={() => {
          props.options.destroy?.()
          node.select()
        }}
        style={style}
      >
        {props.options.nodes?.[0].id === node.id ? (
          <CheckOutlined className="engine-context-menu-tree-selecte-icon" />
        ) : null}
        {intl(node.title)}
      </div>
      <div className="engine-context-menu-tree-children">{props.children}</div>
    </Tree>
  )
}

let destroyFn: Function | undefined

/** The antd `Menu` items of parsed context menu entries. */
export function parseContextMenuAsItems(
  menus: IPublicTypeContextMenuItem[],
  options: IOptions = {},
): ContextMenuItem[] {
  const items: ContextMenuItem[] = []
  menus.forEach((menu, index) => {
    const key = menu.name || String(index)
    if (menu.type === IPublicEnumContextMenuType.SEPARATOR) {
      items.push({ type: 'divider', key })
      return
    }

    if (menu.type === IPublicEnumContextMenuType.MENU_ITEM) {
      const className = classNames('engine-context-menu-item', {
        disabled: menu.disabled,
      })
      if (menu.items && menu.items.length) {
        items.push({
          key,
          className,
          popupClassName: 'engine-context-menu',
          label: (
            <div className="engine-context-menu-text">{intl(menu.title)}</div>
          ),
          children: parseContextMenuAsItems(menu.items, options),
        })
      } else {
        items.push({
          key,
          className,
          disabled: menu.disabled,
          onClick: () => {
            menu.action?.()
          },
          label: (
            <div className="engine-context-menu-text">
              {menu.title ? intl(menu.title) : null}
              {menu.help ? (
                <HelpTip size="xs" help={menu.help} direction="right" />
              ) : null}
            </div>
          ),
        })
      }
    }

    if (menu.type === IPublicEnumContextMenuType.NODE_TREE) {
      items.push({
        type: 'group',
        key,
        label: <Tree node={options.nodes?.[0]} options={options} />,
      })
    }
  })

  return items
}

export function parseContextMenuProperties(
  menus: (
    | IPublicTypeContextMenuAction
    | Omit<IPublicTypeContextMenuAction, 'items'>
  )[],
  options: IOptions & {
    event?: MouseEvent
  },
  level = 1,
): IPublicTypeContextMenuItem[] {
  destroyFn?.()

  const { nodes, destroy } = options
  if (level > MAX_LEVEL) {
    logger.warn(
      'context menu level is too deep, please check your context menu config',
    )
    return []
  }

  return menus
    .filter(
      (menu) =>
        !menu.condition || (menu.condition && menu.condition(nodes || [])),
    )
    .map((menu) => {
      const {
        name,
        title,
        type = IPublicEnumContextMenuType.MENU_ITEM,
        help,
      } = menu

      const result: IPublicTypeContextMenuItem = {
        name,
        title,
        type,
        help,
        action: () => {
          destroy?.()
          menu.action?.(nodes || [], options.event)
        },
        disabled: (menu.disabled && menu.disabled(nodes || [])) || false,
      }

      if ('items' in menu && menu.items) {
        result.items = parseContextMenuProperties(
          typeof menu.items === 'function'
            ? menu.items(nodes || [])
            : menu.items,
          options,
          level + 1,
        )
      }

      return result
    })
    .reduce(
      (
        menus: IPublicTypeContextMenuItem[],
        currentMenu: IPublicTypeContextMenuItem,
      ) => {
        if (!currentMenu.name) {
          return menus.concat([currentMenu])
        }

        const index = menus.find((item) => item.name === currentMenu.name)
        if (!index) {
          return menus.concat([currentMenu])
        } else {
          return menus
        }
      },
      [],
    )
}

/**
 * The antd config of the designer (theme, locale), set by the engine: the
 * context menu renders in its own root, outside the designer's provider.
 */
export const designerAntdConfig: ConfigProviderProps = {}

/**
 * Opens a context menu at the mouse position (plus `offset`, e.g. the canvas
 * position for an event of the canvas frame). Returns the function closing it;
 * it also closes on an outside click, Escape or a click in the canvas frame.
 */
export function createContextMenu(
  items: ContextMenuItem[],
  {
    event,
    offset = [0, 0],
  }: {
    event: MouseEvent | React.MouseEvent
    offset?: [number, number]
  },
) {
  event.preventDefault()
  event.stopPropagation()
  destroyFn?.()

  const x = event.clientX + offset[0]
  const y = event.clientY + offset[1]

  const container = document.createElement('div')
  container.className = 'engine-context-menu-container'
  document.body.appendChild(container)
  const root = createRoot(container)

  const onMouseDown = (e: MouseEvent) => {
    if (!container.contains(e.target as Node)) destroy()
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') destroy()
  }
  const destroy = () => {
    document.removeEventListener('mousedown', onMouseDown, true)
    document.removeEventListener('keydown', onKeyDown, true)
    window.removeEventListener('blur', destroy)
    root.unmount()
    container.remove()
    if (destroyFn === destroy) destroyFn = undefined
  }
  // after the event that opens the menu
  setTimeout(() => {
    document.addEventListener('mousedown', onMouseDown, true)
    document.addEventListener('keydown', onKeyDown, true)
    // a click in the canvas frame takes the focus from the page
    window.addEventListener('blur', destroy)
  })

  root.render(
    <ConfigProvider {...designerAntdConfig}>
      <Dropdown
        open
        menu={{
          items,
          selectable: false,
          className: 'engine-context-menu',
          // the anchor is a point: the menu would be as narrow as its labels
          style: { minWidth: 160 },
        }}
        getPopupContainer={() => container}
      >
        <span
          className="engine-context-menu-anchor"
          style={{ left: x, top: y }}
        />
      </Dropdown>
    </ConfigProvider>,
  )

  destroyFn = destroy
  return destroy
}

/** Opens a menu of `menus` at the mouse. Returns the function closing it. */
export function openContextMenu(
  menus: IPublicTypeContextMenuAction[],
  event: MouseEvent | React.MouseEvent,
): (() => void) | undefined {
  event.preventDefault()
  event.stopPropagation()
  let close: (() => void) | undefined
  const items = parseContextMenuAsItems(
    parseContextMenuProperties(menus, { destroy: () => close?.() }),
  )
  if (items.length) close = createContextMenu(items, { event })
  return close
}

/** Its children open a menu of `menus` on a right click. */
export function ContextMenu({
  menus,
  children,
}: {
  menus: IPublicTypeContextMenuAction[]
  children: React.ReactElement | React.ReactElement[]
}) {
  const onContextMenu = (event: React.MouseEvent) =>
    void openContextMenu(menus, event)
  return React.Children.map(children, (child) =>
    React.cloneElement(
      child as React.ReactElement<{ onContextMenu: typeof onContextMenu }>,
      { onContextMenu },
    ),
  )
}
