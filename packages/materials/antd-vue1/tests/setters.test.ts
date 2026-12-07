import { describe, expect, it } from 'vitest'
import { fieldsOf, propOf, settersOf } from '../../setters'

const metas = import.meta.glob<{ default: any }>('../src/lowcode/*/meta.ts', {
  eager: true,
})
const setters = (path: string) => settersOf(metas, path)
const fields = (path: string) => fieldsOf(metas, path)
const first = (path: string): any => [propOf(metas, path)?.setter].flat()[0]

describe('antd-vue1 setters', () => {
  it('picks icons', () => {
    for (const path of ['AButton.icon', 'AAvatar.icon', 'AIcon.type']) {
      expect(setters(path)).toEqual(['CIconSetter', 'StringSetter'])
      expect(first(path).props).toEqual({ library: 'antd3' })
    }
    // a string is no icon there
    for (const path of ['AAlert.icon', 'ASelect.suffixIcon', 'AStepsStep.icon'])
      expect(setters(path).slice(0, 2)).toEqual(['CIconSetter', 'SlotSetter'])
    expect(first('AAlert.icon').props).toEqual({
      library: 'antd3',
      component: 'AIcon',
      nameProp: 'type',
    })
    expect(setters('ACollapse.expandIcon')).toEqual(['FunctionSetter'])
  })

  it('edits lists', () => {
    for (const path of [
      'ASelect.options',
      'ACascader.options',
      'ATree.treeData',
      'AMenu.openKeys',
    ])
      expect(setters(path)).toEqual(['ArraySetter', 'JsonSetter'])
    expect(fields('ACard.tabList')).toEqual(['key*', 'tab*'])
    expect(fields('ATable.columns').slice(0, 2)).toEqual([
      'title*',
      'dataIndex*',
    ])
    expect(setters('ATable.dataSource')).toEqual(['JsonSetter'])
  })

  it('has no default that changes the page', () => {
    for (const path of [
      'AAutoComplete.optionLabelProp',
      'AStepsStep.status',
      'ADatePicker.mode',
      'ASlider.tipFormatter',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(propOf(metas, path), path).not.toHaveProperty('defaultValue')
    }
  })
})
