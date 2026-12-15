import { isESModule } from '@cdlab996/lowcode-protocol'
import { isReactComponent } from '@cdlab996/lowcode-shared/react'
import type {
  IPublicTypeIconConfig,
  IPublicTypeIconType,
} from '@cdlab996/lowcode-types'
import type { CSSProperties, ReactNode } from 'react'
import { cloneElement, createElement, isValidElement } from 'react'
import './icon-font.css'

const URL_RE = /^(https?:)\/\//i

/** Font sizes of the named icon sizes. */
const ICON_SIZES: Record<string, number> = {
  xxs: 8,
  xs: 12,
  small: 16,
  medium: 20,
  large: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
}

/** A glyph of the engine's icon font (`icon-font.css`). */
function FontIcon({
  type,
  size,
  className,
  style,
}: IPublicTypeIconConfig & { style?: CSSProperties }) {
  const fontSize =
    typeof size === 'number'
      ? size
      : size === 'inherit'
        ? 'inherit'
        : size && ICON_SIZES[size]
  return (
    <i
      className={['lc-icon', `lc-icon-${type}`, className]
        .filter(Boolean)
        .join(' ')}
      style={fontSize ? { ...style, fontSize } : style}
      aria-hidden="true"
    />
  )
}

export function createIcon(
  icon?: IPublicTypeIconType | null,
  props?: Record<string, unknown>,
): ReactNode {
  if (!icon) {
    return null
  }
  if (isESModule(icon)) {
    icon = icon.default as IPublicTypeIconType
  }
  if (typeof icon === 'string') {
    if (URL_RE.test(icon)) {
      return createElement('img', {
        src: icon,
        class: props?.className,
        ...props,
      })
    }
    return <FontIcon {...(props as object)} type={icon} />
  }
  // Component icons (antd's) take their size from the font size
  const fontSize =
    typeof props?.size === 'number'
      ? props.size
      : typeof props?.size === 'string'
        ? ICON_SIZES[props.size]
        : undefined
  const sized = fontSize
    ? { ...props, style: { fontSize, ...(props?.style as object) } }
    : props
  if (isValidElement(icon)) {
    // The element's own style wins
    const own = (icon.props as { style?: object }).style
    const { size: _size, ...elementProps } = sized ?? {}
    return cloneElement(icon, {
      ...elementProps,
      ...(own ? { style: { ...(sized?.style as object), ...own } } : {}),
    })
  }
  if (isReactComponent(icon)) {
    return createElement(icon, {
      class: props?.className,
      ...sized,
    })
  }

  return (
    <FontIcon {...(icon as IPublicTypeIconConfig)} {...(props as object)} />
  )
}
