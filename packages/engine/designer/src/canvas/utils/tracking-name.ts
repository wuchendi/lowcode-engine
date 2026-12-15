import type { INode } from '../../document'

/** The component of a node in the events the designer reports. */
export function trackingName(node: INode): string {
  const { npm, componentName } = node.componentMeta ?? {}
  return (
    [npm?.package, npm?.componentName].filter(Boolean).join('-') ||
    componentName ||
    ''
  )
}
