import * as React from 'react'
import ColorPickerInput from '../../components/color-picker-input'

export interface ColorSetterProps {
  value?: unknown
  /** `undefined` when cleared. */
  onChange: (value: string | undefined) => void
  placeholder?: string
  /** A hint, unless there is a `placeholder`. */
  defaultValue?: unknown
}

const text = (value: unknown) => (typeof value === 'string' ? value : undefined)

export default function ColorSetter(props: ColorSetterProps) {
  const { value, onChange, placeholder, defaultValue } = props
  return (
    <ColorPickerInput
      className="lowcode-setter-color"
      value={text(value)}
      placeholder={placeholder ?? text(defaultValue)}
      onChange={(color) => onChange(color || undefined)}
    />
  )
}
ColorSetter.displayName = 'ColorSetter'
