import '../../fixtures/window'
import { Editor, Setters } from '@cdlab996/lowcode-engine-core'
import { effect, stop } from '@vue/reactivity'
import { shellModelFactory } from '../../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../../src/designer/designer'
import { SettingField } from '../../../src/designer/setting/setting-field'
import { SettingTopEntry } from '../../../src/designer/setting/setting-top-entry'
import settingSchema from '../../fixtures/schema/setting'

const expression = { type: 'JSExpression', value: 'this.a' }

/** The setting entry of nodes with the given props. */
function entry(...props: object[]) {
  const editor = new Editor()
  editor.set('setters', new Setters() as any)
  const designer = new Designer({ editor, shellModelFactory } as any)
  const doc = designer.project.open(settingSchema as any)!
  const nodes = props.map((item) =>
    doc.createNode({ componentName: 'Button', props: item } as any),
  )
  return {
    top: new SettingTopEntry(editor, nodes as any),
    nodes: nodes as any[],
  }
}

describe('reading a nested field', () => {
  it.each([
    ['a string', 'x'],
    ['an expression', expression],
    ['an empty list', []],
    ['a list', [{ a: 1 }]],
    ['an object', { a: 1 }],
  ])('leaves %s as it is', (_, value) => {
    const { top, nodes } = entry({ list: value })
    const field = new SettingField(top, { name: 'list' })
    const item = field.createField({ name: '3' })
    const leaf = item.createField({ name: 'title' })
    expect(leaf.getValue()).toBeUndefined()
    expect(field.getPropValue('missing')).toBeUndefined()
    expect(nodes[0].export().props.list).toEqual(value)
  })

  it('leaves the nodes of a multiple selection as they are', () => {
    const { top, nodes } = entry({ list: 'x' }, { list: [] })
    const item = new SettingField(top, { name: 'list' }).createField({
      name: '0',
    })
    expect(item.valueState).toBe(0)
    expect(nodes.map((node) => node.export().props.list)).toEqual(['x', []])
  })

  it('is reactive, also to a prop that does not exist yet', () => {
    const { top, nodes } = entry({})
    const leaf = new SettingField(top, { name: 'list' })
      .createField({ name: '0' })
      .createField({ name: 'title' })
    const seen: unknown[] = []
    const runner = effect(() => seen.push(leaf.getValue()))
    nodes[0].setPropValue('list', [{ title: 'a' }])
    nodes[0].setPropValue('list.0.title', 'b')
    nodes[0].setPropValue('list', expression)
    expect(seen.filter((v, i) => i > 0 && v !== seen[i - 1])).toEqual([
      'a',
      'b',
      undefined,
    ])
    stop(runner)
  })
})

it('keeps the keys of list items in order', () => {
  const { top, nodes } = entry({ list: ['a', 'b'] })
  const field = new SettingField(top, { name: 'list' })
  const b = field.createField({ name: '1' })
  b.setKey(0)
  field.setValue(['b', 'a'])
  expect(nodes[0].getProp('list').map((prop: any) => prop.key)).toEqual([0, 1])
})
