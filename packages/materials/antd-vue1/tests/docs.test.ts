import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import { describe, expect, it } from 'vitest'
import { readMetas } from '../../read'

const { defaultOf, events, notContainers, props } = readMetas(
  import.meta.glob<{ default: IPublicTypeComponentMetadata }>(
    '../src/lowcode/*/meta.ts',
    { eager: true },
  ),
)

describe('antd-vue1 metas', () => {
  it('layout parts are containers', () => {
    expect(
      notContainers(
        'ALayout',
        'ALayoutHeader',
        'ALayoutContent',
        'ALayoutFooter',
        'ALayoutSider',
        'ARow',
        'ACol',
      ),
    ).toEqual([])
  })

  it('have the props of the tables headed 成员', () => {
    expect(props('AInputNumber')).toEqual(
      expect.arrayContaining(['min', 'max', 'step', 'precision']),
    )
    expect(props('AAffix')).toEqual(['offsetBottom', 'offsetTop', 'target'])
    expect(props('AAnchor')).toEqual(
      expect.arrayContaining(['affix', 'bounds', 'targetOffset']),
    )
    expect(defaultOf('AInputNumber', 'max')).toBeUndefined()
    expect(defaultOf('AAffix', 'offsetTop')).toBeUndefined()
  })

  it('have the change of a checkable tag, not of a tag', () => {
    expect(events('ATag')).not.toContain('onChange')
    expect(events('ATagCheckableTag')).toEqual(['onChange'])
  })

  it('have the props of the types of a progress', () => {
    expect(props('AProgress')).toEqual(
      expect.arrayContaining(['strokeWidth', 'gapDegree', 'gapPosition']),
    )
    expect(defaultOf('AProgress', 'strokeWidth')).toBeUndefined()
    expect(defaultOf('AProgress', 'gapDegree')).toBeUndefined()
  })

  it('have no fields of a rule in a form', () => {
    expect(props('AForm')).not.toContain('max')
  })

  it('have the close of a drawer', () => {
    expect(events('ADrawer')).toEqual(['onClose'])
  })

  it('have no fields of the search of a cascader', () => {
    expect(props('ACascader')).not.toContain('render')
  })
})
