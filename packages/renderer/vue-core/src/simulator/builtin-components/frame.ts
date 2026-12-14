import { defineComponent } from 'vue'
import type { VueComponent } from '../../adapter'
import { getAdapter } from '../../adapter'
import { HtmlContent } from '../../renderer/html-content'
import { listenersAsProps } from '../../renderer/listeners'

const size = (value: unknown) =>
  /^\d+$/.test(String(value)) ? `${value}px` : value

/**
 * An iframe in the canvas: it would swallow the mouse events that select and
 * drag its node, so it fills an element of the node and takes none (see
 * `.lc-frame` in simulator.css).
 */
const canvasFrame = (name: string, frame: string | VueComponent) =>
  defineComponent({
    name,
    inheritAttrs: false,
    setup(_props, context) {
      const { h } = getAdapter()
      return () => {
        // Vue 2 puts class and style on the root element by itself
        const {
          class: className,
          style,
          id,
          width,
          height,
          ...rest
        } = context.attrs
        return h(
          'span',
          {
            class: ['lc-frame', className],
            style: [{ width: size(width), height: size(height) }, style],
            id,
          },
          {
            default: () => [
              h(frame, { ...rest, ...listenersAsProps(context) }),
            ],
          },
        )
      }
    },
  }) as VueComponent

export const canvasFrames: Record<string, VueComponent> = {
  iframe: canvasFrame('CanvasIframe', 'iframe'),
  HtmlContent: canvasFrame('CanvasHtmlContent', HtmlContent),
}
