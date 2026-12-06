import { describe, expect, it } from 'vitest'
import { fieldsOf, propOf, settersOf } from '../../setters'

const metas = import.meta.glob<{ default: any }>('../src/lowcode/*/meta.ts', {
  eager: true,
})
const setters = (path: string) => settersOf(metas, path)
const fields = (path: string) => fieldsOf(metas, path)
const first = (path: string): any => [propOf(metas, path)?.setter].flat()[0]

describe('antd-vue4 setters', () => {
  it('picks icons', () => {
    for (const path of [
      'AButton.icon',
      'ADatePicker.suffixIcon',
      'ATree.switcherIcon',
      'AUpload.removeIcon',
    ])
      expect(setters(path)).toEqual(['CIconSetter', 'SlotSetter'])
    expect(setters('AInput.prefix')).toEqual([
      'CIconSetter',
      'SlotSetter',
      'StringSetter',
    ])
    expect(first('AButton.icon').props).toEqual({
      library: 'antd',
      component: 'AIcon',
      nameProp: 'type',
    })
    expect(setters('AIcon.type')).toEqual(['CIconSetter', 'StringSetter'])
    // an image, a function of the state, a slot that does not exist
    for (const path of [
      'AQRCode.icon',
      'AInputPassword.iconRender',
      'ATypographyParagraph.enterEnterIcon',
    ])
      expect(setters(path)).not.toContain('CIconSetter')
  })

  it('edits lists', () => {
    for (const path of [
      'ASelect.options',
      'AAnchor.items',
      'AMenu.items',
      'ASteps.items',
      'ATreeSelect.treeData',
      'ARate.tooltips',
    ])
      expect(setters(path)).toEqual(['ArraySetter', 'JsonSetter'])
    expect(fields('ASelect.options')).toEqual(['label*', 'value*', 'disabled'])
    expect(fields('ATable.columns')).toContain('customRender')
    expect(setters('ATable.dataSource')).toEqual(['JsonSetter'])
    expect(setters('ADatePicker.presets')).toEqual(['JsonSetter'])
  })

  it('has no default that changes the page', () => {
    for (const path of [
      'ATreeSelect.treeNodeLabelProp',
      'ATreeSelect.filterTreeNode',
      'ASlider.tipFormatter',
      'ACheckbox.v-model:checked',
      'AStep.status',
      'ABadge.title',
      'ADatePicker.format',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(propOf(metas, path), path).not.toHaveProperty('defaultValue')
    }
  })
})
