import type { ColorPickerProps } from 'antd'
import { ColorPicker, Input } from 'antd'
import * as React from 'react'

type Color = Parameters<NonNullable<ColorPickerProps['onChange']>>[0]

/** A picked color as CSS: hex when opaque, `rgba()` otherwise. */
export function colorText(color: Color) {
  return color.toRgb().a === 1 ? color.toHexString() : color.toRgbString()
}

interface ColorPickerInputProps {
  value?: string
  /** The color picked from without a value. */
  defaultColor?: string
  /** The text typed or picked; `''` when cleared. */
  onChange: (value: string) => void
  className?: string
  placeholder?: string
}

/** A text input for any CSS color, with antd's color picker as its prefix. */
export default function ColorPickerInput({
  value,
  defaultColor,
  onChange,
  className,
  placeholder,
}: ColorPickerInputProps) {
  return (
    <Input
      className={className}
      allowClear
      placeholder={placeholder}
      value={value ?? ''}
      onChange={(e) => onChange(e.target.value)}
      prefix={
        <ColorPicker
          size="small"
          value={value || defaultColor}
          onChange={(color) => onChange(colorText(color))}
        />
      }
    />
  )
}
