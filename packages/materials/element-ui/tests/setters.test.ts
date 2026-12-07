import { describe, expect, it } from 'vitest'
import { fieldsOf, propOf, settersOf } from '../../setters'

const metas = import.meta.glob<{ default: any }>('../src/lowcode/*/meta.ts', {
  eager: true,
})
const setters = (path: string) => settersOf(metas, path)
const fields = (path: string) => fieldsOf(metas, path)
const first = (path: string): any => [propOf(metas, path)?.setter].flat()[0]

describe('element-ui setters', () => {
  it('picks icons', () => {
    for (const path of [
      'ElButton.icon',
      'ElInput.prefixIcon',
      'ElSwitch.activeIconClass',
      'ElBreadcrumb.separatorClass',
    ]) {
      expect(setters(path)).toEqual(['CIconSetter', 'StringSetter'])
      expect(first(path).props).toEqual({ library: 'element' })
    }
    expect(setters('ElStep.icon')).toEqual([
      'CIconSetter',
      'StringSetter',
      'SlotSetter',
    ])
    // the name without el-icon-, a status
    expect(setters('ElIcon.name')).toEqual(['StringSetter'])
    expect(setters('ElResult.icon')).not.toContain('CIconSetter')
  })

  it('edits lists', () => {
    for (const path of [
      'ElCascader.options',
      'ElTree.data',
      'ElImage.previewSrcList',
      'ElTransfer.data',
    ])
      expect(setters(path)).toEqual(['ArraySetter', 'JsonSetter'])
    expect(fields('ElTableColumn.filters')).toEqual(['text*', 'value*'])
    expect(first('ElRate.colors').props.itemSetter).toBe('ColorSetter')
    for (const path of ['ElTable.data', 'ElCalendar.range', 'ElForm.rules'])
      expect(setters(path)).toEqual(['JsonSetter'])
  })

  it('picks colors and dates', () => {
    for (const path of [
      'ElRadioGroup.fill',
      'ElColorPicker.v-model',
      'ElTag.color',
    ])
      expect(setters(path)[0]).toBe('ColorSetter')
    expect(setters('ElCalendar.v-model')[0]).toBe('DateSetter')
  })

  it('has no default that changes the page', () => {
    for (const path of [
      'ElPopconfirm.confirmButtonType',
      'ElDatePicker.format',
      'ElInputNumber.v-model',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(propOf(metas, path), path).not.toHaveProperty('defaultValue')
    }
  })
})
