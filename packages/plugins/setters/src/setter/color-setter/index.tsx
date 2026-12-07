import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import * as React from 'react'
import ColorPickerInput from '../../components/color-picker-input'

export interface ColorSetterProps {
  field?: IPublicModelSettingField
  value?: unknown
  /** `undefined` when cleared. */
  onChange: (value: string | undefined) => void
  placeholder?: string
  /** A hint, unless there is a `placeholder`. */
  defaultValue?: unknown
}

const text = (value: unknown) => (typeof value === 'string' ? value : undefined)

export default function ColorSetter(props: ColorSetterProps) {
  const { field, value, onChange, placeholder } = props
  // The default is a hint: as the text, it would come back whenever the input
  // is emptied
  const isDefault = !!field && field.getValue() === undefined
  const defaultColor = text(isDefault ? value : props.defaultValue)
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
ColorSetter.displayName = 'ColorSetter'
