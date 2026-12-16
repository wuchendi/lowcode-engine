import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import * as React from 'react'
import ColorPickerInput from '../../components/color-picker-input'

const text = (value: unknown) => (typeof value === 'string' ? value : undefined)

/** `placeholder` and `defaultValue` are only hints. */
function ColorSetter(props: SetterProps<string>) {
  const { field, value, onChange, placeholder } = props
  // The default is a hint: as the text, it would come back whenever the input
  // is emptied
  const isDefault = field.getValue() === undefined
  const defaultColor = text(
    isDefault && value !== undefined ? value : props.defaultValue,
  )
  return (
    <ColorPickerInput
      className="lowcode-setter-color"
      value={isDefault ? undefined : text(value)}
      defaultColor={defaultColor}
      placeholder={placeholder ?? defaultColor}
      onChange={(color) => onChange(color || undefined)}
    />
  )
}

export default defineSetter({
  name: 'ColorSetter',
  title: { type: 'i18n', 'zh-CN': '颜色', 'en-US': 'Color' },
  valueTypes: ['string'],
  component: ColorSetter,
})
