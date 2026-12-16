import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import * as React from 'react'
import InputNumber from '../../components/input-number'
import { useInputValue } from '../../input-value'
import { cleared } from '../../value'

interface NumberSetterProps extends SetterProps<number> {
  min?: number
  max?: number
  step?: number | string
  units?: string
  precision?: number
}

function NumberSetter(props: NumberSetterProps) {
  const {
    field,
    onChange,
    min = Number.MIN_SAFE_INTEGER,
    max = Number.MAX_SAFE_INTEGER,
    step = 1,
    units = '',
    precision = 0,
  } = props
  const { value, hint, setEmptied } = useInputValue(field, props.value)
  return (
    <InputNumber
      style={{ width: '100%' }}
      className="lowcode-setter-number"
      value={value ?? null}
      placeholder={hint ?? props.placeholder}
      min={min}
      max={max}
      precision={precision}
      step={step}
      suffix={units || undefined}
      onChange={(val) => {
        setEmptied(val == null)
        onChange(val == null ? cleared(field, 0) : Number(val))
      }}
    />
  )
}

export default defineSetter({
  name: 'NumberSetter',
  valueTypes: ['number'],
  component: NumberSetter,
})
