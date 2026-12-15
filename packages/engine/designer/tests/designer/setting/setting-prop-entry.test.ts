import '../../fixtures/window'
import { Editor, Setters as InnerSetters } from '@cdlab996/lowcode-engine-core'
import type { DocumentModel } from 'designer/src/document'
import { shellModelFactory } from '../../../../engine/src/modules/shell-model-factory'
import { Designer } from '../../../src/designer/designer'
import { SettingPropEntry } from '../../../src/designer/setting/setting-prop-entry'
import { SettingTopEntry } from '../../../src/designer/setting/setting-top-entry'
import { Node } from '../../../src/document/node/node'
import divMeta from '../../fixtures/component-metadata/div'
import settingSchema from '../../fixtures/schema/setting'

const editor = new Editor()

describe('SettingPropEntry', () => {
  let designer: Designer
  let doc: DocumentModel
  let setters: any
  beforeEach(() => {
    setters = new InnerSetters()
    editor.set('setters', setters)
    designer = new Designer({ editor, shellModelFactory })
    designer.createComponentMeta(divMeta)
    doc = designer.project.open(settingSchema)
  })
  afterEach(() => {
    designer._componentMetasMap.value.clear()
    designer = null
    doc.purge()
    doc = null
  })

  describe('standalone unit', () => {
    let mockNode: Node
    let mockTopEntry: SettingTopEntry
    beforeEach(() => {
      mockNode = new Node(designer.currentDocument, {
        componentName: 'Button',
        props: {
          a: 'str',
          b: 222,
          obj: {
            x: 1,
          },
          jse: {
            type: 'JSExpression',
            value: 'state.a',
            mock: 111,
          },
        },
      })
      mockTopEntry = new SettingTopEntry(editor, [mockNode])
    })
    afterEach(() => {
      mockNode = null
      mockTopEntry = null
    })

    it('group entries ignore setKey and remove', () => {
      // type: group
      const prop = new SettingPropEntry(mockTopEntry, 'xGroup', 'group')
      expect(prop.setKey('xxx')).toBeUndefined()
      expect(prop.remove()).toBeUndefined()

      const prop2 = new SettingPropEntry(mockTopEntry, '#xGroup')
      expect(prop2.setKey('xxx')).toBeUndefined()
      expect(prop2.remove()).toBeUndefined()
    })

    it('setValue / getValue / onValueChange', () => {
      // Existing prop
      const prop1 = mockTopEntry.getProp('a')
      prop1.extraProps = {
        getValue: (prop, val) => `prefix ${val}`,
        // prop is a shell prop entry
        setValue: (prop, val) => {
          prop.setValue(`modified ${val}`, { disableMutator: true })
        },
        defaultValue: 'default',
      }

      expect(prop1.getDefaultValue()).toBe('default')
      expect(prop1.getValue()).toBe('prefix str')

      // disableMutator: true
      prop1.setValue('bbb', false, false, { disableMutator: true })
      expect(prop1.getValue()).toBe('prefix bbb')

      // disableMutator: false
      prop1.setValue('bbb')
      expect(prop1.getValue()).toBe('prefix modified bbb')

      const mockFn3 = vi.fn()
      const prop2 = mockTopEntry.getProp('obj')
      const prop3 = prop2.get('x')
      const offFn = prop3.onValueChange(mockFn3)
      expect(prop3.getValue()).toBe(1)
      prop3.setValue(2)
      expect(mockFn3).toHaveBeenCalled()

      offFn()
      prop3.setValue(3)
      mockFn3.mockClear()
      expect(mockFn3).toHaveBeenCalledTimes(0)

      const prop4 = mockTopEntry.getProp('b')
      prop4.extraProps = {
        getValue: () => {
          throw 'error'
        },
      }
      expect(prop4.getValue()).toBe(222)
    })

    it('clearValue', () => {
      const prop1 = mockTopEntry.getProp('a')
      prop1.clearValue()
      expect(prop1.getValue()).toBeUndefined()

      const mockFn = vi.fn()
      prop1.extraProps = {
        setValue: mockFn,
      }
      prop1.clearValue()
      expect(mockFn).toHaveBeenCalled()
    })

    it('setUseVariable / isUseVariable / getMockOrValue', () => {
      const prop1 = mockTopEntry.getProp('jse')

      expect(prop1.isUseVariable()).toBeTruthy()

      expect(prop1.getMockOrValue()).toEqual(111)

      prop1.setUseVariable(false)
      expect(prop1.getValue()).toEqual(111)
      prop1.setUseVariable(true)
      expect(prop1.getValue()).toEqual({
        type: 'JSExpression',
        value: '',
        mock: 111,
      })
      prop1.setUseVariable(true)
    })
  })

  describe('settingEntry created by a node', () => {
    it('common methods', () => {
      const divNode = doc?.getNode('div')

      const { settingEntry } = divNode!
      const behaviorProp = settingEntry.getProp('behavior')
      expect(behaviorProp.getProps()).toBe(settingEntry)
      expect(behaviorProp.props).toBe(settingEntry)
      expect(behaviorProp.getKey()).toBe('behavior')
      behaviorProp.setKey('behavior2')
      expect(behaviorProp.getKey()).toBe('behavior2')
      behaviorProp.setKey('behavior')

      expect(behaviorProp.getNode()).toBe(divNode)
      expect(behaviorProp.getId().startsWith('entry')).toBeTruthy()
      expect(behaviorProp.designer).toBe(designer)
      expect(behaviorProp.isSingle).toBeTruthy()
      expect(behaviorProp.isMultiple).toBeFalsy()
      expect(behaviorProp.isGroup).toBeFalsy()
      expect(behaviorProp.isSameComponent).toBeTruthy()
      expect(typeof settingEntry.getValue).toBe('function')
      settingEntry.getValue()

      behaviorProp.setExtraPropValue('extraPropA', 'heihei')
      expect(behaviorProp.getExtraPropValue('extraPropA', 'heihei'))
    })

    it('setValue / getValue', () => {
      const divNode = doc?.getNode('div')

      const { settingEntry } = divNode!
      const behaviorProp = settingEntry.getProp('behavior')
      expect(behaviorProp.getValue()).toBe('NORMAL')
      expect(behaviorProp.getMockOrValue()).toBe('NORMAL')

      behaviorProp.setValue('LARGE')
      expect(behaviorProp.getValue()).toBe('LARGE')
      // behaviorProp.setPropValue('behavior', 'SMALL');
      // expect(behaviorProp.getValue()).toBe('SMALL');
      behaviorProp.setValue('NORMAL')
      expect(behaviorProp.getValue()).toBe('NORMAL')
      behaviorProp.clearValue()
      behaviorProp.clearPropValue()
      expect(behaviorProp.getValue()).toBeUndefined()

      behaviorProp.setValue('LARGE')
      expect(behaviorProp.getValue()).toBe('LARGE')
      behaviorProp.remove()
      expect(divNode?.getProp('behavior').getValue()).toBeUndefined()
    })

    it('a group entry passes its path through to its fields', () => {
      const divNode = doc?.getNode('div')

      const { settingEntry } = divNode!
      const group = settingEntry.items.find(
        (item: any) => item.name === 'groupkgzzeo41',
      ) as any
      expect(group.isGroup).toBeTruthy()
      expect(group.type).toBe('group')
      expect(group.path).toEqual([])

      const fieldIdProp = group.items.find(
        (item: any) => item.name === 'fieldId',
      )
      expect(fieldIdProp.isGroup).toBeFalsy()
      expect(fieldIdProp.path).toEqual(['fieldId'])
      expect(fieldIdProp.getValue()).toBe('div_k1ow3h1o')
      expect(settingEntry.get('fieldId')).toBe(fieldIdProp)

      fieldIdProp.setValue('div_k1ow3h1o_new')
      expect(divNode?.getPropValue('fieldId')).toBe('div_k1ow3h1o_new')
    })

    it('a JSExpression prop', () => {
      designer.createComponentMeta(divMeta)
      designer.project.open(settingSchema)
      const { currentDocument } = designer.project
      const divNode = currentDocument?.getNode('div')

      const { settingEntry } = divNode!
      const customClassNameProp = settingEntry.getProp('customClassName')
      expect(customClassNameProp.isUseVariable()).toBeTruthy()

      expect(customClassNameProp.getValue()).toEqual({
        type: 'JSExpression',
        value: 'getFromSomewhere()',
      })
      expect(customClassNameProp.getMockOrValue()).toBeUndefined()

      const customClassName2Prop = settingEntry.getProp('customClassName2')
      expect(customClassName2Prop.getMockOrValue()).toEqual({
        hi: 'mock',
      })
    })
  })
})
