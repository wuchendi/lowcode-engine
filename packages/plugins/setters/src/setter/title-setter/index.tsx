import { Input, Switch } from 'antd'
import React, { useState } from 'react'

import './index.css'

export interface TitleSetterProps {
  value: string
  defaultValue: string
  defaultChecked?: boolean
  onChange?: (value: string) => void
}

const TitleSetter = (props: TitleSetterProps) => {
  const { value, defaultValue, defaultChecked, onChange } = props
  const [checked, setChecked] = useState(defaultChecked ?? !!value)

  const handleToggle = (vis: boolean) => {
    onChange?.(vis ? value || defaultValue : '')
    setChecked(vis)
  }
  const handleChangeText = (text: string | number) => {
    onChange?.(String(text))
  }

  return (
    <div className="setter-title">
      <Switch size="small" checked={checked} onChange={handleToggle} />
      {checked && (
        <Input
          value={value}
          onChange={(e) => handleChangeText(e.target.value)}
        />
      )}
    </div>
  )
}

export default TitleSetter
