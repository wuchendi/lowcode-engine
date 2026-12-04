import { Input } from 'antd'
import * as React from 'react'

interface StringSetterProps {
  value: string
  defaultValue: string
  placeholder: string
  onChange: (val: string) => void
}

export default class StringSetter extends React.PureComponent<
  StringSetterProps,
  any
> {
  static displayName = 'StringSetter'

  render() {
    const { onChange, placeholder, value } = this.props
    return (
      <Input
        value={value}
        placeholder={placeholder || ''}
        onChange={(e) => onChange(e.target.value)}
        style={{ width: '100%' }}
      />
    )
  }
}
