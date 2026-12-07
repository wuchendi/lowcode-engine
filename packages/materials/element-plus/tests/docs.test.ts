import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import { describe, expect, it } from 'vitest'
import { readMetas } from '../../read'

const { events, notContainers, props } = readMetas(
  import.meta.glob<{ default: IPublicTypeComponentMetadata }>(
    '../src/lowcode/*/meta.ts',
    { eager: true },
  ),
)

describe('element-plus metas', () => {
  it('layout parts are containers', () => {
    expect(
      notContainers(
        'ElContainer',
        'ElHeader',
        'ElAside',
        'ElMain',
        'ElFooter',
        'ElRow',
        'ElCol',
      ),
    ).toEqual([])
  })

  it('have the props and slots that came with a version', () => {
    expect(props('ElTimeline')).toEqual(['reverse', 'mode'])
    expect(props('ElInputNumber')).toContain('decrease-icon')
    expect(props('ElSwitch')).toContain('active-action')
  })

  it('have the events and slots after a table of options', () => {
    expect(events('ElDrawer')).toContain('onClose')
    expect(props('ElDrawer')).toContain('footer')
    expect(notContainers('ElDrawer', 'ElWatermark')).toEqual([])
    expect(events('ElSelectV2')).toContain('onChange')
  })

  it('have the props and events of the tree and the select in a tree select', () => {
    expect(props('ElTreeSelect')).toEqual(
      expect.arrayContaining([
        'v-model',
        'multiple',
        'data',
        'showCheckbox',
        'cacheData',
      ]),
    )
    expect(events('ElTreeSelect')).toEqual(
      expect.arrayContaining(['onChange', 'onNodeClick']),
    )
    expect(notContainers('ElTreeSelect')).toEqual(['ElTreeSelect'])
    expect(props('ElTree')).not.toContain('disabled')
  })
})
