import * as icons from '@ant-design/icons'
import type { ComponentProps, ComponentType } from 'react'
import { createElement, forwardRef } from 'react'

type IconProps = ComponentProps<typeof icons.SearchOutlined>

/** The icons among the exports of the library; the rest are helpers. */
const ICON = /(Outlined|Filled|TwoTone)$/

/** The icon of `@ant-design/icons` named by `type`, with the other props. */
export const Icon = forwardRef<HTMLSpanElement, Omit<IconProps, 'ref'>>(
  function Icon({ type, ...props }, ref) {
    if (!type) return null
    const icon = ICON.test(type)
      ? (icons as unknown as Record<string, ComponentType<IconProps>>)[type]
      : undefined
    if (icon) return createElement(icon, { ...props, ref })
    console.warn(`Icon: "${type}" is not an icon of @ant-design/icons`)
    return null
  },
)
