import '../../fixtures/window'
import { Editor, Setters } from '@cdlab996/lowcode-engine-core'
import { watch } from '@vue/reactivity'
import { shellModelFactory } from '../../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../../src/designer/designer'
import { SettingTopEntry } from '../../../src/designer/setting/setting-top-entry'
import type { Node } from '../../../src/document/node/node'
import divMeta from '../../fixtures/component-metadata/div'
import settingSchema from '../../fixtures/schema/setting'

const editor = new Editor()

describe('SettingTopEntry', () => {
  let designer: Designer
  beforeEach(() => {
    editor.set('setters', new Setters())
    designer = new Designer({ editor, shellModelFactory })
  })
  afterEach(() => {
    designer._componentMetasMap.value.clear()
    designer = null
  })

  describe('settingEntry created by a node', () => {
    it('common methods', () => {
      designer.createComponentMeta(divMeta)
      designer.project.open(settingSchema)
      const { currentDocument } = designer.project
      const divNode = currentDocument?.getNode('div')

      const { settingEntry } = divNode!
      expect(settingEntry.getPropValue('behavior')).toBe('NORMAL')
      expect(settingEntry.getProp('behavior').getValue()).toBe('NORMAL')
      settingEntry.setPropValue('behavior', 'LARGE')
      expect(settingEntry.getPropValue('behavior')).toBe('LARGE')
      expect(settingEntry.get('behavior').getValue()).toBe('LARGE')
      settingEntry.getProp('behavior').setValue('SMALL')
      expect(settingEntry.getPropValue('behavior')).toBe('SMALL')
      settingEntry.clearPropValue('behavior')
      expect(settingEntry.getPropValue('behavior')).toBeUndefined()

      expect(settingEntry.getPropValue('fieldId')).toBe('div_k1ow3h1o')
      settingEntry.setPropValue('fieldId', 'div_k1ow3h1o_new')
      expect(settingEntry.getPropValue('fieldId')).toBe('div_k1ow3h1o_new')

      expect(settingEntry.getExtraPropValue('extraPropA')).toBe('haha')
      settingEntry.setExtraPropValue('extraPropA', 'haha2')
      expect(settingEntry.getExtraPropValue('extraPropA')).toBe('haha2')

      settingEntry.mergeProps({
        newPropA: 'haha',
      })
      expect(settingEntry.getPropValue('newPropA')).toBe('haha')
      settingEntry.setProps({
        newPropB: 'haha',
      })
      expect(settingEntry.getPropValue('newPropB')).toBe('haha')
      settingEntry.setValue({
        newPropC: 'haha',
      })
      expect(settingEntry.getPropValue('newPropC')).toBe('haha')

      expect(settingEntry.getPage()).toBe(currentDocument)
      expect(settingEntry.getNode()).toBe(divNode)
      expect(settingEntry.node).toBe(divNode)
      expect(settingEntry.getId()).toBe('div')
      expect(settingEntry.first).toBe(divNode)
      expect(settingEntry.designer).toBe(designer)
      expect(settingEntry.isSingle).toBeTruthy()
      expect(settingEntry.isMultiple).toBeFalsy()
      expect(settingEntry.isSameComponent).toBeTruthy()

      expect(typeof settingEntry.getValue).toBe('function')
      settingEntry.getValue()
    })

    it('onMetadataChange', () => {
      designer.createComponentMeta(divMeta)
      designer.project.open(settingSchema)
      const { currentDocument } = designer.project
      const divNode = currentDocument?.getNode('div') as Node

      const { settingEntry } = divNode!
      const mockFn = vi.fn()
      settingEntry.componentMeta.onMetadataChange(mockFn)
      settingEntry.componentMeta.refreshMetadata()
      expect(mockFn).toHaveBeenCalled()
    })

    it('keeps custom views among the setting items', () => {
      const TopView = () => null
      const GroupView = () => null
      const [behavior, style, group, ...rest] = divMeta.configure.props
      designer.createComponentMeta({
        ...divMeta,
        configure: {
          ...divMeta.configure,
          props: [
            TopView,
            behavior,
            style,
            { ...group, items: [GroupView, ...group.items] },
            ...rest,
          ],
        },
      })
      designer.project.open(settingSchema)
      const divNode = designer.project.currentDocument?.getNode('div') as Node

      const { settingEntry } = divNode
      expect(settingEntry.items[0]).toBe(TopView)
      expect(settingEntry.items[1].name).toBe('behavior')
      const groupField = settingEntry.items[3] as any
      expect(groupField.isGroup).toBeTruthy()
      expect(groupField.items[0]).toBe(GroupView)
      expect(groupField.items[1].name).toBe('fieldId')
    })

    it('purge clears the items', () => {
      designer.createComponentMeta(divMeta)
      designer.project.open(settingSchema)
      const { currentDocument } = designer.project
      const divNode = currentDocument?.getNode('div')

      const { settingEntry } = divNode!
      expect(settingEntry.items).toHaveLength(3)
      settingEntry.purge()
      expect(settingEntry.items).toHaveLength(0)
    })

    it('should notify when _first is set to null', () => {
      const nodes = [
        { id: '1', propsData: {} },
        { id: '2', propsData: {} },
      ]
      const entry = new SettingTopEntry(editor as any, nodes as any)

      const mockFn = vi.fn()
      const dispose = watch(() => entry.first, mockFn)

      // purge sets _first to null, which the watcher observes
      entry.purge()
      dispose()

      expect(mockFn).toHaveBeenCalledTimes(1)
      expect(mockFn.mock.calls[0][0]).toBeNull()
    })

    it('throws without nodes', () => {
      const create1 = designer.createSettingEntry.bind(designer)
      const create2 = designer.createSettingEntry.bind(designer, [])
      expect(create1).toThrowError('nodes should not be empty')
      expect(create2).toThrowError('nodes should not be empty')
    })
  })

  describe('designer.createSettingEntry with several nodes', () => {
    it('nodes of the same component', () => {
      designer.project.open(settingSchema)
      const { currentDocument } = designer.project
      const divNode = currentDocument?.getNode('div')
      const divNode2 = currentDocument?.getNode('div2')
      const settingEntry = designer.createSettingEntry([divNode, divNode2])

      expect(settingEntry.isMultiple).toBeTruthy()
      expect(settingEntry.isSameComponent).toBeTruthy()
      expect(settingEntry.isSingle).toBeFalsy()

      expect(settingEntry.getPropValue('behavior')).toBe('NORMAL')
      expect(settingEntry.getProp('behavior').getValue()).toBe('NORMAL')
      settingEntry.setPropValue('behavior', 'LARGE')
      expect(settingEntry.getPropValue('behavior')).toBe('LARGE')
      expect(settingEntry.get('behavior').getValue()).toBe('LARGE')
      // Every node received the value
      expect(divNode?.getPropValue('behavior')).toBe('LARGE')
      expect(divNode2?.getPropValue('behavior')).toBe('LARGE')

      settingEntry.getProp('behavior').setValue('SMALL')
      expect(settingEntry.getPropValue('behavior')).toBe('SMALL')
      // Every node received the value
      expect(divNode?.getPropValue('behavior')).toBe('SMALL')
      expect(divNode2?.getPropValue('behavior')).toBe('SMALL')

      settingEntry.clearPropValue('behavior')
      expect(settingEntry.getPropValue('behavior')).toBeUndefined()
      // Every node received the value
      expect(divNode?.getPropValue('behavior')).toBeUndefined()
      expect(divNode2?.getPropValue('behavior')).toBeUndefined()

      expect(settingEntry.getPropValue('fieldId')).toBe('div_k1ow3h1o')
      settingEntry.setPropValue('fieldId', 'div_k1ow3h1o_new')
      expect(settingEntry.getPropValue('fieldId')).toBe('div_k1ow3h1o_new')

      expect(settingEntry.getExtraPropValue('extraPropA')).toBe('haha')
      settingEntry.setExtraPropValue('extraPropA', 'haha2')
      expect(settingEntry.getExtraPropValue('extraPropA')).toBe('haha2')
    })

    it('nodes of different components', () => {
      designer.project.open(settingSchema)
      const { currentDocument } = designer.project
      const divNode = currentDocument?.getNode('div')
      const testNode = currentDocument?.getNode('test')
      const settingEntry = designer.createSettingEntry([divNode, testNode])

      expect(settingEntry.isMultiple).toBeTruthy()
      expect(settingEntry.isSameComponent).toBeFalsy()
      expect(settingEntry.isSingle).toBeFalsy()

      // With nodes of different types the UI no longer exposes these setters, so they are not asserted here
      // Open question: should they be guarded against direct API calls?
    })
  })
})
