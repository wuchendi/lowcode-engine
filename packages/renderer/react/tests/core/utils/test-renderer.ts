import type { ReactElement } from 'react'
import { act } from 'react'
import type {
  ReactTestRenderer,
  TestRendererOptions,
} from 'react-test-renderer'
import TestRenderer from 'react-test-renderer'

// React 19 renders asynchronously: updates in tests are flushed with `act`
;(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true

/** `TestRenderer.create`, its renders, updates and unmount flushed. */
export function create(
  element: ReactElement,
  options?: TestRendererOptions,
): ReactTestRenderer {
  let renderer: ReactTestRenderer | undefined
  act(() => {
    renderer = TestRenderer.create(element, options)
  })
  const { update, unmount } = renderer!
  renderer!.update = (next) => act(() => update(next))
  renderer!.unmount = () => act(() => unmount())
  return renderer!
}

export default { create }
