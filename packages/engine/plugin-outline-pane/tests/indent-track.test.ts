import type { IPublicModelNode } from '@cdlab996/lowcode-types'
import { IndentTrack } from '../src/helper/indent-track'
import { createTree } from './context'

/*
 * The page: root > div > text1, text2; card (empty container). Text is not
 * a container.
 */
function setup() {
  const { nodeOf } = createTree()
  const loc = (
    target: string,
    index: number | null,
    globalX: number,
    extra: { source?: string; type?: string } = {},
  ) =>
    ({
      target: nodeOf(target),
      source: extra.source ?? 'outline',
      detail: { type: extra.type ?? 'Children', index },
      event: { globalX },
    }) as any
  return { nodeOf, loc, track: new IndentTrack() }
}

const ids = (result: [IPublicModelNode, number | undefined] | null) =>
  result && ([result[0].id, result[1]] as const)

describe('IndentTrack', () => {
  it.each([
    ['moves left at the end of a parent', 'div', 2, -15, ['root', 1]],
    ['moves left inside a parent', 'div', 1, -30, null],
    ['moves left at the end of the root', 'root', 2, -15, null],
    ['moves right after a container', 'root', 1, 15, ['div', 2]],
    ['moves right after an empty container', 'root', 2, 15, ['card', 0]],
    ['moves right after a leaf', 'div', 1, 15, null],
    ['moves right at the start', 'div', 0, 15, null],
    ['moves less than the indent', 'root', 1, 14, null],
  ])('%s', (_, target, index, delta, expected) => {
    const { loc, track } = setup()
    const result = track.getIndentParent(
      loc(target, index, 100),
      loc(target, index, 100 + delta),
    )
    expect(ids(result)).toEqual(expected)
  })

  type Change = {
    target?: string
    index?: number | null
    source?: string
    type?: string
  }
  it.each<[string, Change]>([
    ['another target', { target: 'div' }],
    ['another index', { index: 2 }],
    ['another source', { source: 'canvas' }],
    ['another location type', { type: 'Other' }],
    ['no index', { index: null }],
  ])('ignores a location with %s', (_, change) => {
    const { loc, track } = setup()
    const next = loc(
      change.target ?? 'root',
      change.index === undefined ? 1 : change.index,
      200,
      change,
    )
    expect(track.getIndentParent(loc('root', 1, 100), next)).toBeNull()
  })

  it('measures from where the last indent happened', () => {
    const { loc, track } = setup()
    const at = (x: number) => loc('root', 1, x)
    expect(track.getIndentParent(at(100), at(110))).toBeNull()
    // still measured from 100
    expect(ids(track.getIndentParent(at(110), at(115)))).toEqual(['div', 2])
    // measured from 115 now
    expect(track.getIndentParent(at(115), at(125))).toBeNull()
    expect(ids(track.getIndentParent(at(125), at(130)))).toEqual(['div', 2])
  })

  it('starts over after reset or a location change', () => {
    const { loc, track } = setup()
    expect(
      track.getIndentParent(loc('root', 1, 100), loc('root', 1, 110)),
    ).toBeNull()
    track.reset()
    // measured from the new last location
    expect(
      track.getIndentParent(loc('root', 1, 110), loc('root', 1, 120)),
    ).toBeNull()
    expect(
      track.getIndentParent(loc('root', 1, 120), loc('div', 1, 120)),
    ).toBeNull()
    expect(
      track.getIndentParent(loc('root', 1, 120), loc('root', 1, 134)),
    ).toBeNull()
  })
})
