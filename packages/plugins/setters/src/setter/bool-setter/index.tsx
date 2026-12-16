import { defineSetter } from '@cdlab996/lowcode-engine'
import { Switch } from 'antd'
import * as React from 'react'

export default defineSetter<boolean>({
  name: 'BoolSetter',
  valueTypes: ['boolean'],
  component: ({ value = false, onChange }) => (
    <Switch
      className="switch-style"
      checked={value}
      size="small"
      onChange={(checked) => onChange(checked)}
    />
  ),
})
