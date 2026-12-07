import { describe, expect, it } from 'vitest'
import { fieldsOf, propOf, settersOf } from '../../setters'

const metas = import.meta.glob<{ default: any }>('../src/lowcode/*/meta.ts', {
  eager: true,
})
const setters = (path: string) => settersOf(metas, path)
const fields = (path: string) => fieldsOf(metas, path)
const first = (path: string): any => [propOf(metas, path)?.setter].flat()[0]

describe('element-plus setters', () => {
  it('picks icons, and keeps the setters of before', () => {
    for (const path of ['ElButton.icon', 'ElLink.icon', 'ElStep.icon'])
      expect(setters(path)).toEqual([
        'CIconSetter',
        'SlotSetter',
        'StringSetter',
      ])
    for (const path of ['ElInput.prefix', 'ElSwitch.active', 'ElAlert.icon'])
      expect(setters(path)).toEqual(['CIconSetter', 'SlotSetter'])
    expect(setters('ElSvgIcon.name')).toEqual(['CIconSetter', 'StringSetter'])
  })

  it('has no icon setter where no slot takes the icon', () => {
    for (const path of [
      'ElAvatar.icon',
      'ElButton.loadingIcon',
      'ElButton.loading',
      'ElInput.prefixIcon',
      'ElPopconfirm.icon',
      'ElResult.icon',
      'ElStatistic.prefix',
      'ElSubMenu.expandOpenIcon',
      'ElTimelineItem.icon',
      'ElTree.icon',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(setters(path), path).not.toContain('CIconSetter')
    }
  })

  it('edits lists', () => {
    for (const path of [
      'ElSelect.options',
      'ElCheckboxGroup.options',
      'ElTree.data',
      'ElImage.previewSrcList',
      'ElTreeSelect.data',
      'ElTreeSelect.defaultCheckedKeys',
    ])
      expect(setters(path)).toEqual(['ArraySetter', 'JsonSetter'])
    expect(fields('ElSelect.options')).toEqual(['label*', 'value*', 'disabled'])
    expect(first('ElCascader.options').props.childrenKey).toBe('children')
    for (const path of ['ElTable.data', 'ElBadge.offset'])
      expect(setters(path)).not.toContain('ArraySetter')
  })

  it('picks colors and times', () => {
    for (const path of ['ElRadioGroup.fill', 'ElColorPicker.v-model'])
      expect(setters(path)[0]).toBe('ColorSetter')
    // a list of colors or a map
    expect(setters('ElRate.colors')).toEqual(['ArraySetter', 'JsonSetter'])
    expect(setters('ElTimeSelect.start')[0]).toBe('TimePicker')
  })

  it('has no default that changes the page', () => {
    for (const path of [
      'ElIcon.color',
      'ElIcon.size',
      'ElSelect.suffixIcon',
      'ElTable.emptyText',
      'ElUpload.httpRequest',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(propOf(metas, path), path).not.toHaveProperty('defaultValue')
    }
  })
})
