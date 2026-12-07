import { describe, expect, it } from 'vitest'
import { fieldsOf, propOf, settersOf } from '../../setters'

const metas = import.meta.glob<{ default: any }>('../src/lowcode/*/meta.ts', {
  eager: true,
})
const setters = (path: string) => settersOf(metas, path)
const fields = (path: string) => fieldsOf(metas, path)
const first = (path: string): any => [propOf(metas, path)?.setter].flat()[0]

describe('vant2 setters', () => {
  it('picks icons', () => {
    // a name or the URL of an image
    for (const path of [
      'VanButton.icon',
      'VanField.leftIcon',
      'VanSteps.activeIcon',
      'VanIcon.name',
    ]) {
      expect(setters(path)).toEqual(['CIconSetter', 'StringSetter'])
      expect(first(path).props).toEqual({ library: 'vant' })
    }
    expect(setters('VanCheckbox.icon')).toEqual(['CIconSetter', 'SlotSetter'])
    // the slot of a prop that picks icons
    expect(setters('VanField.left-icon')).toEqual(['SlotSetter'])
    expect(setters('VanButton.iconPrefix')).toEqual(['StringSetter'])
  })

  it('edits lists', () => {
    for (const path of [
      'VanDropdownItem.options',
      'VanPicker.columns',
      'VanImagePreview.images',
      'VanField.rules',
    ])
      expect(setters(path)).toEqual(['ArraySetter', 'JsonSetter'])
    expect(fields('VanPopover.actions').slice(0, 2)).toEqual(['text*', 'icon*'])
    expect(setters('VanArea.areaList')).toEqual(['JsonSetter'])
  })

  it('picks colors', () => {
    for (const path of [
      'VanNotify.background',
      'VanCircle.fill',
      'VanTag.color',
    ])
      expect(setters(path)[0]).toBe('ColorSetter')
  })

  it('has no default that changes the page', () => {
    for (const path of [
      'VanIndexBar.indexList',
      'VanSwipe.width',
      'VanCollapseItem.name',
    ]) {
      expect(propOf(metas, path), path).toBeDefined()
      expect(propOf(metas, path), path).not.toHaveProperty('defaultValue')
    }
  })
})
