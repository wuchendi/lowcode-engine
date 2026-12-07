import { engineConfig } from '@cdlab996/lowcode-editor-core'
import type {
  IPublicModelPluginContext,
  IPublicTypeContextMenuAction,
} from '@cdlab996/lowcode-types'
import {
  createContextMenu,
  parseContextMenuAsItems,
  parseContextMenuProperties,
} from '@cdlab996/lowcode-utils'
import React, { useCallback } from 'react'

export function ContextMenu({
  children,
  menus,
  pluginContext,
}: {
  menus: IPublicTypeContextMenuAction[]
  children: React.ReactElement[] | React.ReactElement
  pluginContext: IPublicModelPluginContext
}): React.ReactElement<any, string | React.JSXElementConstructor<any>> {
  const handleContextMenu = useCallback(
    (event: React.MouseEvent) => {
      event.preventDefault()
      event.stopPropagation()

      let destroyFn: Function | undefined
      const destroy = () => {
        destroyFn?.()
      }
      const children = parseContextMenuAsItems(
        parseContextMenuProperties(menus, {
          destroy,
          pluginContext,
        }),
        { pluginContext },
      )

      if (!children?.length) {
        return
      }

      destroyFn = createContextMenu(children, { event })
    },
    [menus],
  )

  if (!engineConfig.get('enableContextMenu')) {
    return <>{children}</>
  }

  if (!menus) {
    return <>{children}</>
  }

  // Clone children and attach the onContextMenu handler
  const childrenWithContextMenu = React.Children.map(children, (child) =>
    React.cloneElement(
      child as React.ReactElement<{ onContextMenu?: typeof handleContextMenu }>,
      { onContextMenu: handleContextMenu },
    ),
  )

  return <>{childrenWithContextMenu}</>
}

ContextMenu.create = (
  pluginContext: IPublicModelPluginContext,
  menus: IPublicTypeContextMenuAction[],
  event: MouseEvent,
) => {
  event.preventDefault()
  event.stopPropagation()

  const children = parseContextMenuAsItems(
    parseContextMenuProperties(menus, {
      pluginContext,
    }),
    {
      pluginContext,
    },
  )

  if (!children?.length) {
    return
  }

  return createContextMenu(children, {
    event,
  })
}
