import { WarningOutlined } from '@ant-design/icons'
import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import { Flex, Tooltip, Typography } from 'antd'
import React from 'react'
import JsonSetter from '.'
import { intl } from './locale'

/** Edits, as JSON, a value that a visual setter cannot represent. */
export default function JsonFallback({
  field,
  value,
  inline,
  onChange = (val) => field.setValue(val as never),
  removeProp = () => field.setValue(undefined as never),
}: {
  field: IPublicModelSettingField
  value: unknown
  /** In a row: the notice is a tooltip. */
  inline?: boolean
  onChange?: (value: unknown) => void
  removeProp?: () => void
}) {
  const setter = (
    <JsonSetter
      field={field}
      value={value}
      onChange={onChange}
      removeProp={removeProp}
    />
  )
  if (inline) {
    return (
      <Flex align="center" gap={4} className="lc-setter-json-fallback">
        <Tooltip title={intl('FallbackNotice')}>
          <WarningOutlined aria-label={intl('FallbackNotice')} />
        </Tooltip>
        {setter}
      </Flex>
    )
  }
  return (
    <Flex vertical gap={4} className="lc-setter-json-fallback">
      {setter}
      <Typography.Text type="secondary">
        {intl('FallbackNotice')}
      </Typography.Text>
    </Flex>
  )
}
