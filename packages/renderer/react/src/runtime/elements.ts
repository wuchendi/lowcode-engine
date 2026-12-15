import { htmlContentProps } from '@cdlab996/lowcode-protocol'
import { isNativeTag } from '@cdlab996/lowcode-renderer-core'
import { isReactComponent } from '@cdlab996/lowcode-shared/react'
import { createElement, forwardRef } from 'react'

/** Props for a DOM element: `class` as `className`. */
export function elementProps(
  props: Record<string, unknown>,
): Record<string, unknown> {
  const result: Record<string, unknown> = {}
  for (const [key, value] of Object.entries(props)) {
    result[key === 'class' ? 'className' : key] = value
  }
  return result
}

/** The iframe props of an `HtmlContent`, which runs no script. */
export const htmlFrameProps = (props: Record<string, unknown>) => ({
  sandbox: '',
  srcDoc: props.html,
  ...elementProps(htmlContentProps(props)),
})

/** Shows its `html` in a sandboxed iframe. */
const HtmlContent = forwardRef<HTMLIFrameElement, Record<string, unknown>>(
  (props, ref) => createElement('iframe', { ...htmlFrameProps(props), ref }),
)
HtmlContent.displayName = 'HtmlContent'

/**
 * The component of a node: an override, the built-in `HtmlContent`, the
 * entry of the components map, or a native tag (a string), also
 * when the entry of a tag is no component.
 */
export function resolveComponent(
  name: string,
  components: Record<string, unknown>,
  overrides?: Record<string, unknown>,
): unknown {
  if (overrides?.[name]) return overrides[name]
  if (name === 'HtmlContent') return HtmlContent
  const entry = components[name]
  if (isNativeTag(name) && !isReactComponent(entry)) return name
  return entry ?? null
}
