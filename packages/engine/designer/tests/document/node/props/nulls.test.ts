import '../../../fixtures/window'
import { Editor } from '@cdlab996/lowcode-editor-core'
import { IPublicEnumTransformStage } from '@cdlab996/lowcode-types'
import { shellModelFactory } from '../../../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../../../src/designer/designer'
import type { Project } from '../../../../src/project/project'

const { Save, Render, Serilize, Clone } = IPublicEnumTransformStage

const nulls = () => ({
  top: null,
  options: [{ label: 'a', value: null }, { value: null }, null, [null, 1]],
  config: { none: null, nested: { none: null, one: 1 }, empty: {}, list: [] },
  only: { none: null },
  empty: {},
  text: 'a',
})

const page = (props: any, extras?: any) => ({
  componentName: 'Page',
  id: 'page',
  fileName: 'page',
  children: [{ componentName: 'Button', id: 'button', props, ...extras }],
})

describe('null values of a page', () => {
  let designer: Designer
  let project: Project

  const open = (props: any, extras?: any) =>
    project.open(page(props, extras) as any)!
  const schemaOf = (doc: any, stage: any = Save) =>
    doc.export(stage).children[0]
  const propsOf = (doc: any, stage: any = Save) => schemaOf(doc, stage).props
  const button = (doc: any) => doc.getNode('button')

  beforeEach(() => {
    const editor = new Editor()
    designer = new Designer({ editor, shellModelFactory } as any)
    editor.set('designer', designer)
    project = designer.project as Project
  })

  afterEach(() => {
    project.unload()
    designer.purge()
  })

  it.each([Save, Render, Serilize, Clone])(
    'are kept by import and export (%s)',
    (stage) => {
      expect(propsOf(open(nulls()), stage)).toStrictEqual(nulls())
    },
  )

  it('are kept as another key is edited', () => {
    const doc = open(nulls())
    const node = button(doc)
    node.setPropValue('text', 'b')
    node.setPropValue('options.0.label', 'b')
    node.setPropValue('config.nested.one', 2)
    const expected: any = nulls()
    expected.text = 'b'
    expected.options[0].label = 'b'
    expected.config.nested.one = 2
    expect(propsOf(doc)).toStrictEqual(expected)
  })

  it('are kept as a value is replaced', () => {
    const doc = open({ ...nulls(), options: [{ value: 1 }], top: 1 })
    const node = button(doc)
    node.setPropValue('options', nulls().options)
    node.setPropValue('top', null)
    expect(propsOf(doc)).toStrictEqual(nulls())
  })

  it('are kept by undo and redo', () => {
    const doc = open(nulls())
    const { history } = doc
    // Ends the session: an edit right after would be part of the opening
    history.savePoint()
    button(doc).setPropValue('text', 'b')
    history.back()
    expect(propsOf(doc)).toStrictEqual(nulls())
    history.forward()
    expect(propsOf(doc)).toStrictEqual({ ...nulls(), text: 'b' })
  })

  it('are kept out of the props too', () => {
    const doc = open({}, { loop: null, condition: null, title: null })
    expect(schemaOf(doc)).toMatchObject({
      loop: null,
      condition: null,
      title: null,
    })
  })

  it('no extra of a node becomes null by itself', () => {
    expect(
      Object.entries(schemaOf(open({}))).filter(([, v]) => v === null),
    ).toEqual([])
  })

  it('undefined is no value', () => {
    const doc = open({ ...nulls(), none: undefined, map: { none: undefined } })
    expect(propsOf(doc)).toStrictEqual(nulls())
    button(doc).setPropValue('top', undefined)
    button(doc).setPropValue('config.none', undefined)
    const { top: _top, ...expected } = nulls()
    const { none: _none, ...config } = expected.config
    expect(propsOf(doc)).toStrictEqual({ ...expected, config })
  })

  it('a cleared value is gone, at any depth', () => {
    const doc = open({ a: null, b: { c: null, d: 1 }, e: { f: null } })
    const node = button(doc)
    node.clearPropValue('a')
    node.clearPropValue('b.c')
    node.clearPropValue('e.f')
    expect(propsOf(doc)).toStrictEqual({ b: { d: 1 } })
  })

  it('a cleared record stays in its list', () => {
    const doc = open({ options: [{ label: 'a' }, { label: 'b' }] })
    button(doc).clearPropValue('options.0.label')
    expect(propsOf(doc)).toStrictEqual({ options: [{}, { label: 'b' }] })
  })

  it('a cleared value can be set to what it was', () => {
    const doc = open({ a: null, b: { c: null } })
    const node = button(doc)
    node.clearPropValue('a')
    node.clearPropValue('b.c')
    node.setPropValue('a', null)
    node.setPropValue('b.c', null)
    expect(propsOf(doc)).toStrictEqual({ a: null, b: { c: null } })
  })
})
