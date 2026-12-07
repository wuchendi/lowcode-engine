import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import { Input } from 'antd'
import * as React from 'react'
import { useInputValue } from '../../input-value'
import { cleared } from '../../value'

interface TextAreaSetterProps {
  field?: IPublicModelSettingField
  value?: string
  placeholder?: string
  /** `undefined` when cleared. */
  onChange: (val: string | undefined) => void
}

export default function TextAreaSetter(props: TextAreaSetterProps) {
  const { field, onChange, placeholder } = props
  const { value, hint, setEmptied } = useInputValue(field, props.value)
  return (
    <Input.TextArea
      value={value ?? ''}
      placeholder={hint ?? placeholder}
      onChange={(e) => {
        setEmptied(!e.target.value)
        onChange(e.target.value || cleared(field, ''))
      }}
      style={{ width: '100%' }}
    />
  )
}
TextAreaSetter.displayName = 'TextAreaSetter'
