import { htmlContentProps } from '@cdlab996/lowcode-protocol'
import { isForwardRefType, isReactComponent } from '@cdlab996/lowcode-utils'
import adapter from '../adapter'

const NATIVE_TAG = /^[a-z][a-z0-9-]*$/
const VOID_TAG =
  /^(?:area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr)$/
const INTERNAL_PROP = /^(?:__.*|_leaf|_componentName|componentId|forwardRef)$/

/** Props for a DOM element: without the renderer's own, `class` as `className`. */
export function elementProps(props: Record<string, any>): Record<string, any> {
  const result: Record<string, any> = {}
  for (const [key, value] of Object.entries(props)) {
    if (!INTERNAL_PROP.test(key)) {
      result[key === 'class' ? 'className' : key] = value
    }
  }
  return result
}

const nativeTags = new Map<string, any>()

/** The component of a native tag. */
function nativeTag(tag: string) {
  let component = nativeTags.get(tag)
  if (!component) {
    const { createElement, forwardRef } = adapter.getRuntime()
    component = forwardRef((props: any, ref: any) => {
      const { children, ...attributes } = elementProps(props)
      return VOID_TAG.test(tag)
        ? createElement(tag, { ...attributes, ref })
        : createElement(tag, { ...attributes, ref }, children)
    })
    component.displayName = tag
    nativeTags.set(tag, component)
  }
  return component
}

/** The iframe props of an `HtmlContent`, which runs no script. */
export const htmlFrameProps = (props: Record<string, any>) => ({
  sandbox: '',
  srcDoc: props.html,
  ...elementProps(htmlContentProps(props)),
})

let htmlContent: any

function getHtmlContent() {
  if (!htmlContent) {
    const { createElement, forwardRef } = adapter.getRuntime()
    htmlContent = forwardRef((props: any, ref: any) =>
      createElement('iframe', { ...htmlFrameProps(props), ref }),
    )
    htmlContent.displayName = 'HtmlContent'
  }
  return htmlContent
}

let overrides = new Map<string, any>()

/** Built-in components of the canvas, instead of the renderer's. */
export function setBuiltinComponents(components: Record<string, any>) {
  overrides = new Map(Object.entries(components))
}

/**
 * The component of a node: a built-in one, the entry of the components map,
 * or a native tag. A native tag also replaces a forwardRef entry (the wrapper
 * `buildComponents` of the engine makes for a few tags, which gives the
 * element every prop) and an entry that is no component.
 */
export function resolveComponent(name: string, entry: any) {
  if (overrides.has(name)) return overrides.get(name)
  if (name === 'HtmlContent') return getHtmlContent()
  if (
    NATIVE_TAG.test(name) &&
    (!isReactComponent(entry) || isForwardRefType(entry))
  ) {
    return nativeTag(name)
  }
  return entry
}
