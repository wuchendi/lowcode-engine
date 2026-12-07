import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import { describe, expect, it } from 'vitest'
import { readMetas } from '../../read'

const { events, notContainers, props } = readMetas(
  import.meta.glob<{ default: IPublicTypeComponentMetadata }>(
    '../src/lowcode/*/meta.ts',
    { eager: true },
  ),
)

describe('element-ui metas', () => {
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

  it('have the events after a table of options', () => {
    for (const name of ['ElTimePicker', 'ElTimeSelect', 'ElDatePicker'])
      expect(events(name)).toEqual(['onChange', 'onBlur', 'onFocus'])
  })

  it('have the countdown of the statistic', () => {
    expect(props('ElStatistic')).toContain('timeIndices')
    expect(events('ElStatistic')).toEqual(['onChange', 'onFinish'])
  })

  it('have the default and the scoped slots', () => {
    expect(notContainers('ElDialog', 'ElDrawer', 'ElFormItem')).toEqual([])
    expect(props('ElFormItem')).toContain('error')
    expect(props('ElTableColumn')).toContain('header')
    expect(props('ElTree')).not.toContain('disabled')
  })
})
