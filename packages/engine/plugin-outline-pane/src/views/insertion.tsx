import { isLocationChildrenDetail } from '@cdlab996/lowcode-utils'
import classNames from 'classnames'
import type { RefObject } from 'react'
import { useLayoutEffect, useState } from 'react'
import type { Tree } from '../controllers/tree'
import { contentLeft, nodeRow, subtreeRect } from '../helper/rows'

interface Place {
  top: number
  left: number
  invalid: boolean
}

/**
 * The line where a dragged node would drop: before the child at the drop
 * index, after the last child, or under an empty container.
 */
export default function Insertion({
  tree,
  shell,
}: {
  tree: Tree
  shell: RefObject<HTMLDivElement | null>
}) {
  const [place, setPlaceState] = useState<Place | null>(null)
  // it runs after every render: set only a changed place
  const setPlace = (next: Place | null) =>
    setPlaceState((prev) =>
      JSON.stringify(prev) === JSON.stringify(next) ? prev : next,
    )

  // after every render of the tree: the rows are in place
  useLayoutEffect(() => {
    const box = shell.current
    const loc = tree.pluginContext.project.currentDocument?.dropLocation
    const detail = loc?.detail
    const target = loc?.target && tree.getTreeNodeById(loc.target.id)
    if (
      !box ||
      !target ||
      !isLocationChildrenDetail(detail) ||
      detail.index == null ||
      (!target.expanded && !target.isRoot())
    ) {
      setPlace(null)
      return
    }
    const children = (target.children ?? []).filter(
      (child) => !child.node.componentMeta?.isModal,
    )
    const index = detail.index
    let top: number | undefined
    let left: number | undefined
    const at = children[index] && nodeRow(box, children[index].nodeId)
    const last = children.length
      ? nodeRow(box, children[children.length - 1].nodeId)
      : null
    if (at) {
      top = at.getBoundingClientRect().top
      left = contentLeft(at)
    } else if (last) {
      top = subtreeRect(last).bottom
      left = contentLeft(last)
    } else {
      const row = nodeRow(box, target.nodeId)
      if (row) {
        top = row.getBoundingClientRect().bottom
        left = contentLeft(row) + 24
      }
    }
    if (top == null || left == null) {
      setPlace(null)
      return
    }
    const origin = box.getBoundingClientRect()
    setPlace({
      top: top - origin.top - 1,
      left: left - origin.left,
      invalid: detail.valid === false,
    })
  })

  if (!place) return null
  return (
    <div
      className={classNames('insertion', { invalid: place.invalid })}
      style={{ top: place.top, left: place.left }}
    />
  )
}
