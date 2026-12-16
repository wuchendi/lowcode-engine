import { defineSetter } from '@cdlab996/lowcode-engine'
import { Input } from 'antd'
import * as React from 'react'
import { useInputValue } from '../../input-value'
import { cleared } from '../../value'

export default defineSetter<string>({
  name: 'TextAreaSetter',
  valueTypes: ['string'],
  component: function TextAreaSetter({
    field,
    onChange,
    placeholder,
    ...props
  }) {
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
  },
})
