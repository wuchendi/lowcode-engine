import type { CanvasNode } from '@cdlab996/lowcode-shared/canvas'
import cn from 'classnames'
import type { ReactNode } from 'react'
import { createIntl } from './locale'

/**
 * The content of an empty container on the canvas: without children, data
 * or size it could be neither selected nor dropped into.
 */
export function placeholderOf(
  node: CanvasNode | null,
  props: Record<string, any>,
  locale: string | undefined,
): ReactNode {
  if (!node?.isContainer || node.noPlaceholder || props.dataSource) return null
  if (props.style && Object.keys(props.style).length) return null
  const { intl } = createIntl(locale)
  const locked = node.isLocked
  return (
    <div
      className={cn('lc-container-placeholder', {
        'lc-container-locked': locked,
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
