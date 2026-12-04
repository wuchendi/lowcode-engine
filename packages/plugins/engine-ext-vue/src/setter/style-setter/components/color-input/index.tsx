import * as React from 'react'
import ColorPickerInput from '../../../../components/color-picker-input'
import type { onStyleChange, StyleData } from '../../utils/types'

interface ColorInputProps {
  styleKey: string
  styleData: StyleData
  onStyleChange: onStyleChange
  /** The color shown, when it is not the style value itself (a shadow's). */
  color?: string
}

/** A color of the style: cleared, the key leaves the style. */
export default function ColorInput(props: ColorInputProps) {
  const { styleKey, styleData, onStyleChange } = props
  const color = props.color ?? String(styleData[styleKey] ?? '')
  return (
    <ColorPickerInput
      value={color}
      onChange={(value) => onStyleChange([{ styleKey, value: value || null }])}
    />
  )
}
