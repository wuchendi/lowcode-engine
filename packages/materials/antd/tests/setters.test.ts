import { describe, expect, it } from 'vitest'
import { fieldsOf, propOf, settersOf } from '../../setters'

const metas = import.meta.glob<{ default: any }>('../src/lowcode/*/meta.ts', {
  eager: true,
})
const setters = (path: string) => settersOf(metas, path)
const fields = (path: string) => fieldsOf(metas, path)
const first = (path: string): any => [propOf(metas, path)?.setter].flat()[0]

describe('antd setters', () => {
  it('picks icons', () => {
    expect(setters('Button.icon')).toEqual([
      'CIconSetter',
      'SlotSetter',
      'StringSetter',
    ])
    expect(first('Button.icon').props).toEqual({
      library: 'antd',
      component: 'Icon',
      nameProp: 'type',
    })
    expect(setters('Tree.switcherIcon')).toEqual([
      'CIconSetter',
      'SlotSetter',
      'FunctionSetter',
    ])
    for (const path of [
      'Input.prefix',
      'Modal.closeIcon',
      'Menu.overflowedIndicator',
    ])
      expect(setters(path).slice(0, 2)).toEqual(['CIconSetter', 'SlotSetter'])
    // the name of an icon
    expect(setters('Icon.type')).toEqual(['CIconSetter', 'StringSetter'])
    expect(first('Icon.type').props).toEqual({ library: 'antd' })
    // an image, functions, any content
    for (const path of [
      'QRCode.icon',
      'Upload.iconRender',
      'Collapse.expandIcon',
      'Statistic.prefix',
      'Table.Column.sortIcon',
    ])
      expect(setters(path)).not.toContain('CIconSetter')
  })

  it('edits lists', () => {
    for (const path of [
      'Select.options',
      'Menu.items',
      'Tabs.items',
      'Tree.treeData',
      'Form.Item.rules',
      'Tree.defaultExpandedKeys',
      'Rate.tooltips',
    ])
      expect(setters(path)).toEqual(['ArraySetter', 'JsonSetter'])
    expect(fields('Select.options')).toEqual(['label*', 'value*', 'disabled'])
    expect(fields('Table.columns').slice(0, 2)).toEqual([
      'title*',
      'dataIndex*',
    ])
    expect(first('Menu.items').props.childrenKey).toBe('children')
    expect(first('Tree.defaultExpandedKeys').props.itemSetter).toBe(
      'StringSetter',
    )
    // unique keys
    const { initialValue } = first('Tabs.items').props.itemSetter
    expect(initialValue.type).toBe('JSFunction')
    const create = new Function(`return (${initialValue.value})()`)
    expect(create()).toMatchObject({ label: '标签' })
    expect(create().key).not.toBe(create().key)
    // free data, unions with a string, no list
    for (const path of [
      'Table.dataSource',
      'Listy.items',
      'Form.validateTrigger',
      'Row.gutter',
      'Slider.marks',
    ])
      expect(setters(path)).not.toContain('ArraySetter')
  })

  it('picks colors', () => {
    for (const path of ['Tag.color', 'ColorPicker.value', 'QRCode.bgColor'])
      expect(setters(path)[0]).toBe('ColorSetter')
    expect(first('ColorPicker.presets').componentName).toBe('ArraySetter')
  })

  it('has no default that changes the page', () => {
    for (const path of [
      'Select.optionLabelProp',
      'TreeSelect.treeNodeLabelProp',
      'Switch.checked',
      'TimePicker.open',
      'Calendar.mode',
      'Empty.image',
      'Modal.getContainer',
      'Tour.getPopupContainer',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(propOf(metas, path), path).not.toHaveProperty('defaultValue')
    }
    expect(propOf(metas, 'Button.htmlType')?.defaultValue).toBe('button')
    expect(propOf(metas, 'QRCode.errorLevel')?.defaultValue).toBe('M')
  })
})
