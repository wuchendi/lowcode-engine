import { Switch } from 'antd'
import * as React from 'react'

interface BoolSetterProps {
  value: boolean
  disabled: boolean
  defaultValue: any
  onChange: (val: number) => void
}
interface BoolSetterState {
  setterValue: boolean
}
export default class BoolSetter extends React.PureComponent<
  BoolSetterProps,
  BoolSetterState
> {
  static displayName = 'BoolSetter'

  render() {
    const { onChange, value } = this.props
    return (
      <Switch
        className="switch-style"
        checked={value}
        size="small"
        onChange={(val: any) => onChange(val)}
      />
    )
  }
}
