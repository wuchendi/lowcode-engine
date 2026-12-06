import * as antIcons from '@ant-design/icons'
import type { ComponentType, ReactNode } from 'react'
import React from 'react'

import { antd3Icons } from './antd3/icon'
import { elementIcons } from './element/icon'
import { vantIcons } from './vant/icon'

import './element/icon.css'
import './vant/icon.css'

interface IconLibrary {
  /** Names to choose from. */
  icons: string[]
  draw: (name: string) => ReactNode
}

const glyphs = antIcons as unknown as Record<string, ComponentType>
const antdIcons = Object.keys(glyphs).filter((name) =>
  /(Outlined|Filled|TwoTone)$/.test(name),
)

function drawAntd(name: string) {
  return antdIcons.includes(name) ? React.createElement(glyphs[name]!) : null
}

/** The Ant Design icon of an Ant Design 3 type: `file-search`. */
function outlined(type: string) {
  const pascal = type.replace(/(?:^|-)(\w)/g, (_, char) => char.toUpperCase())
  return `${pascal}Outlined`
}

/**
 * The icon sets of the component libraries. The names are what the library
 * takes: class names for Element UI, icon names for Vant, the components of
 * `@ant-design/icons` (antd) and the types of Ant Design 3 (antd3, for
 * ant-design-vue 1).
 */
export const LIBRARIES = {
  element: { icons: elementIcons, draw: (name) => <i className={name} /> },
  vant: {
    icons: vantIcons,
    draw: (name) => <i className={`van-icon van-icon-${name}`} />,
  },
  antd: { icons: antdIcons, draw: drawAntd },
  antd3: { icons: antd3Icons, draw: (name) => drawAntd(outlined(name)) },
} satisfies Record<string, IconLibrary>
