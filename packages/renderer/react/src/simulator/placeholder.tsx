import type { INode } from '@cdlab996/lowcode-designer'
import { getClosestNode } from '@cdlab996/lowcode-utils'
import cn from 'classnames'
import type { ReactNode } from 'react'
import { createIntl } from './locale'

/**
 * The content of an empty container on the canvas: without children, data
 * or size it could be neither selected nor dropped into.
 */
export function placeholderOf(
  node: INode | null,
  props: Record<string, any>,
  locale: string | undefined,
): ReactNode {
  if (!node?.isContainer() || props.dataSource) return null
  if (props.style && Object.keys(props.style).length) return null
  const { intl } = createIntl(locale)
  const locked = getClosestNode(
    node,
    (item) => item?.getExtraProp('isLocked')?.getValue() === true,
  )
  return (
    <div
      className={cn('lc-container-placeholder', {
        'lc-container-locked': !!locked,
      })}
      style={props.placeholderStyle}
    >
      {props.placeholder ||
        intl(
          locked
            ? 'Locked elements and child elements cannot be edited'
            : 'Drag and drop components or templates here',
        )}
    </div>
  )
}
