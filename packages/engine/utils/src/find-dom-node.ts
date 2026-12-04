/**
 * The first host DOM node rendered by a React component instance, found from
 * its fiber (`ReactDOM.findDOMNode` is removed in React 19).
 */
export function findDOMNode(instance: unknown): Element | Text | null {
  if (!instance) return null
  if ((instance as Node).nodeType) return instance as Element | Text
  const visit = (fiber: any): Element | Text | null => {
    for (let node = fiber; node; node = node.sibling) {
      if (node.stateNode?.nodeType) return node.stateNode
      const found = visit(node.child)
      if (found) return found
    }
    return null
  }
  return visit((instance as { _reactInternals?: any })._reactInternals?.child)
}
