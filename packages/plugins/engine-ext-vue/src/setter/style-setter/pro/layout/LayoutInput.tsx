import { Input } from 'antd'
import type { FC } from 'react'
import React from 'react'
import { isCssVarBind } from '../../utils'

export interface LayoutInputProps {
  value?: string | number | null
  placeholder?: string
  maxLength?: number
  onChange?: (value: string) => void
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void
}

/** A borderless input of the layout / position boxes. */
export const BoxInput: FC<LayoutInputProps> = ({
  value,
  onChange,
  ...props
}) => (
  <span className="ext-box-input">
    <Input
      {...props}
      variant="borderless"
      value={value ?? ''}
      onChange={(e) => onChange?.(e.target.value)}
    />
  </span>
)

/** A box input, hidden for a value bound to a CSS variable. */
const LayoutInput: FC<LayoutInputProps> = (props) =>
  isCssVarBind(props.value) ? null : <BoxInput {...props} />

export default LayoutInput
