import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import { Input, Switch } from 'antd'
import React, { useState } from 'react'

import './index.css'

export interface TitleSetterProps {
  field?: IPublicModelSettingField
  prop?: IPublicModelSettingField
  value: string
  defaultValue: string
  defaultChecked?: boolean
  onChange?: (value: string) => void
}

const TitleSetter = (props: TitleSetterProps) => {
  const { value, defaultValue, defaultChecked, onChange, field, prop } = props
  const [checked, setChecked] = useState(defaultChecked)
  const target = field || prop
  const theVal = target?.getValue() || defaultValue || value

  const handleToggle = (vis: boolean) => {
    onChange?.(vis ? theVal : '')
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
          value={theVal}
          onChange={(e) => handleChangeText(e.target.value)}
        />
      )}
    </div>
  )
}

export default TitleSetter
