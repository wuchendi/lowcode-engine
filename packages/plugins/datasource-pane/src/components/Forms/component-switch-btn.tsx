import { FunctionOutlined } from '@ant-design/icons'
import { Button, Tooltip } from 'antd'
import React from 'react'
import { generateClassName } from '../../utils/misc'

export interface ComponentSwitchBtnProps {
  /** The value is a JS expression now. */
  active: boolean
  onClick: () => void
  disabled?: boolean
}

/** Switches a field between its control and a JS expression. */
export function ComponentSwitchBtn({
  active,
  onClick,
  disabled,
}: ComponentSwitchBtnProps) {
  return (
    <Tooltip title={active ? '取消绑定变量' : '绑定变量'}>
      <Button
        className={generateClassName('component-switchbtn')}
        type="text"
        size="small"
        disabled={disabled}
        onClick={onClick}
        icon={
          <FunctionOutlined
            style={{ fontSize: 16, color: active ? '#0079f2' : '#8f9bb3' }}
          />
        }
      />
    </Tooltip>
  )
}
