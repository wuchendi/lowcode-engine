import type { InputNumberProps } from 'antd'
import { InputNumber as AntdInputNumber } from 'antd'
import * as React from 'react'
import { useState } from 'react'

/**
 * antd's number input. Left without typing, it keeps a value out of its range
 * or precision: antd would adjust and write it.
 */
export default function InputNumber(props: InputNumberProps) {
  const [edited, setEdited] = useState(false)
  return (
    <AntdInputNumber
      {...props}
      changeOnBlur={edited}
      onInput={() => setEdited(true)}
      onBlur={() => setEdited(false)}
    />
  )
}
