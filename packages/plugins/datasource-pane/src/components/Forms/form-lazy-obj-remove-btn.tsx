import { DeleteOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import React from 'react'

export interface RemoveBtnProps {
  onClick?: (propertyKey: string) => void
  propertyKey: string
}

export function RemoveBtn(props: RemoveBtnProps) {
  const { onClick, propertyKey } = props
  return (
    <Button
      type="text"
      size="small"
      icon={<DeleteOutlined />}
      onClick={() => onClick?.(propertyKey)}
    />
  )
}
