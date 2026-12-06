import cn from 'classnames'
import type { ComponentType } from 'react'
import { forwardRef } from 'react'
import { elementProps, htmlFrameProps } from '../../core/components/elements'

type Props = Record<string, any>

const size = (value: unknown) =>
  typeof value === 'string' && /^\d+$/.test(value) ? Number(value) : value

/**
 * An iframe in the canvas: it would swallow the mouse events that select and
 * drag its node, so it fills an element of the node and takes none (see
 * `.lc-frame` in renderer.css).
 */
const canvasFrame = (
  displayName: string,
  frameProps: (props: Props) => Props,
): ComponentType<any> => {
  const Frame = forwardRef<HTMLSpanElement, Props>((props, ref) => {
    const { className, style, id, width, height, children, ...rest } =
      frameProps(props)
    return (
      <span
        ref={ref}
        id={id}
        className={cn('lc-frame', className)}
        style={{ width: size(width), height: size(height), ...style } as Props}
      >
        <iframe {...rest} />
      </span>
    )
  })
  Frame.displayName = displayName
  return Frame
}

export const canvasFrames: Record<string, ComponentType<any>> = {
  iframe: canvasFrame('iframe', elementProps),
  HtmlContent: canvasFrame('HtmlContent', htmlFrameProps),
}
