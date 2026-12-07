import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import { describe, expect, it } from 'vitest'
import { readMetas } from '../../read'

const { events, notContainers, props } = readMetas(
  import.meta.glob<{ default: IPublicTypeComponentMetadata }>(
    '../src/lowcode/*/meta.ts',
    { eager: true },
  ),
)

describe('vant4 metas', () => {
  it('layout parts are containers', () => {
    expect(notContainers('VanRow', 'VanCol')).toEqual([])
  })

  it('have the props of the types of a calendar, its events and slots', () => {
    expect(props('VanCalendar')).toEqual(
      expect.arrayContaining(['round', 'maxRange', 'footer']),
    )
    expect(events('VanCalendar')).toContain('onConfirm')
  })

  it('have no slots named after the fit values of an image', () => {
    expect(props('VanImage')).not.toContain('contain')
  })
})
