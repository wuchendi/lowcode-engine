/*
 * The outline is an antd Tree: a flat list of rows, the depth of a row given
 * by its indent units. A node's subtree is its row and the deeper rows after
 * it.
 */

/** The row containing `selector`. */
export function rowOf(shell: Element, selector: string): HTMLElement | null {
  return (
    shell.querySelector(selector)?.closest<HTMLElement>('.ant-tree-treenode') ??
    null
  )
}

/** The row of a node. */
export function nodeRow(shell: Element, nodeId: string) {
  return rowOf(shell, `.tree-node-title[data-id="${nodeId}"]`)
}

function levelOf(row: Element) {
  return row.querySelectorAll(
    ':scope > .ant-tree-indent > .ant-tree-indent-unit',
  ).length
}

/** The rect of a row and the rows of its subtree. */
export function subtreeRect(row: Element): DOMRect {
  const level = levelOf(row)
  let last = row
  let next = row.nextElementSibling
  while (
    next?.classList.contains('ant-tree-treenode') &&
    levelOf(next) > level
  ) {
    last = next
    next = next.nextElementSibling
  }
  const top = row.getBoundingClientRect()
  const bottom = last.getBoundingClientRect()
  return new DOMRect(top.left, top.top, top.width, bottom.bottom - top.top)
}

/** Where the title of a row starts, after its indent and switcher. */
export function contentLeft(row: Element) {
  const content = row.querySelector('.ant-tree-node-content-wrapper')
  return (content ?? row).getBoundingClientRect().left
}
