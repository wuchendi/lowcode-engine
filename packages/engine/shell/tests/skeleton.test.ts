import { EventBus } from '@cdlab996/lowcode-editor-core'
import type { ISkeleton } from '@cdlab996/lowcode-editor-skeleton'
import { SkeletonEvents } from '@cdlab996/lowcode-editor-skeleton'
import { EventEmitter } from '@cdlab996/lowcode-utils'
import { Skeleton } from '../src/api/skeleton'

const cases = [
  ['onShowPanel', SkeletonEvents.PANEL_SHOW],
  ['onHidePanel', SkeletonEvents.PANEL_HIDE],
  ['onShowWidget', SkeletonEvents.WIDGET_SHOW],
  ['onHideWidget', SkeletonEvents.WIDGET_HIDE],
  ['onDisableWidget', SkeletonEvents.WIDGET_DISABLE],
  ['onEnableWidget', SkeletonEvents.WIDGET_ENABLE],
] as const

describe('Skeleton listeners', () => {
  it.each(cases)(
    '%s returns a disposer that unbinds the listener',
    (method, event) => {
      const eventBus = new EventBus(new EventEmitter())
      const skeleton = new Skeleton(
        { editor: { eventBus } } as unknown as ISkeleton,
        'test',
      )
      const listener = vi.fn()

      const dispose = skeleton[method](listener)
      eventBus.emit(event, 'name', {})
      expect(listener).toHaveBeenCalledTimes(1)
      expect(listener.mock.calls[0][0]).toBe('name')

      dispose()
      eventBus.emit(event, 'name', {})
      expect(listener).toHaveBeenCalledTimes(1)
    },
  )
})
