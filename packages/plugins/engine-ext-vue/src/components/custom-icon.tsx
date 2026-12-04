import { createFromIconfontCN } from '@ant-design/icons'
import * as React from 'react'

const ICON_URL = '//at.alicdn.com/t/a/font_2761185_ccl8ob63gmj.js'

// Created on first render: it adds its script to the body, which the page
// head that loads this bundle does not have yet
let Iconfont: ReturnType<typeof createFromIconfontCN> | undefined

/** Font sizes of the size names the setters use. */
const SIZES: Record<string, number> = {
  xxs: 8,
  xs: 12,
  small: 16,
  medium: 20,
  large: 24,
  xl: 28,
  xxl: 36,
  xxxl: 48,
}

interface IconProps {
  type: string
  size?: number | keyof typeof SIZES | 'inherit'
  className?: string
  style?: React.CSSProperties
}

export default (props: IconProps) => {
  const { type, size, className = '', style = {} } = props
  const fontSize = typeof size === 'number' ? size : size && SIZES[size]
  Iconfont ??= createFromIconfontCN({ scriptUrl: ICON_URL })
  return (
    <Iconfont
      type={type}
      className={className}
      style={fontSize ? { fontSize, ...style } : style}
    />
  )
}
