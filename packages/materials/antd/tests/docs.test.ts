import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'
import { describe, expect, it } from 'vitest'
import { readMetas } from '../../read'

const { defaultOf, notContainers, props } = readMetas(
  import.meta.glob<{ default: IPublicTypeComponentMetadata }>(
    '../src/lowcode/*/meta.ts',
    { eager: true },
  ),
)

describe('antd metas', () => {
  it('layout parts are containers', () => {
    expect(
      notContainers(
        'Layout',
        'Layout.Header',
        'Layout.Content',
        'Layout.Footer',
        'Layout.Sider',
        'Row',
        'Col',
      ),
    ).toEqual([])
  })

  it('have the props of the types of a progress', () => {
    expect(props('Progress')).toEqual(
      expect.arrayContaining(['steps', 'strokeWidth', 'gapDegree']),
    )
    expect(defaultOf('Progress', 'gapDegree')).toBeUndefined()
  })
})
