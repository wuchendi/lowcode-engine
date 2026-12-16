import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import { Input, Switch } from 'antd'
import React, { useState } from 'react'
import { emptied } from '../../value'

import './index.css'

interface TitleSetterProps extends SetterProps<string> {
  defaultChecked?: boolean
}

const TitleSetter = (props: TitleSetterProps) => {
  const { field, value, defaultValue, defaultChecked, onChange } = props
  const [checked, setChecked] = useState(defaultChecked ?? !!value)

  const handleToggle = (vis: boolean) => {
    onChange(
      vis ? value || (defaultValue as string | undefined) : emptied(field),
    )
    setChecked(vis)
  }

  return (
    <div className="setter-title">
      <Switch size="small" checked={checked} onChange={handleToggle} />
      {checked && (
        <Input value={value} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  )
}

export default defineSetter({
  name: 'TitleSetter',
  valueTypes: ['string'],
  component: TitleSetter,
})
