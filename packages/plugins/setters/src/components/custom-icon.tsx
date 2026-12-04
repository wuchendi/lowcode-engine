import { createFromIconfontCN } from '@ant-design/icons'
import * as React from 'react'
// The SVG symbols of iconfont project 2761185, drawn by `<use href="#type">`
import symbols from './iconfont.svg?raw'

// Created on first render: it adds the symbols to the body, which the page
// head that loads this bundle does not have yet
let Iconfont: ReturnType<typeof createFromIconfontCN> | undefined

function createIconfont() {
  const sprite = new DOMParser().parseFromString(symbols, 'image/svg+xml')
    .documentElement as unknown as SVGSVGElement
  sprite.setAttribute('aria-hidden', 'true')
  sprite.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'
  document.body.prepend(document.importNode(sprite, true))
  return createFromIconfontCN()
}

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
  Iconfont ??= createIconfont()
  return (
    <Iconfont
      type={type}
      className={className}
      style={fontSize ? { fontSize, ...style } : style}
    />
  )
}
