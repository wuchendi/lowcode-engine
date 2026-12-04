import { Radio, Tooltip } from 'antd'
import * as React from 'react'
import type { onStyleChange, RadioItem } from '../../utils/types'
import Icon from '../icon'
import './index.css'

const RadioGroup = Radio.Group

interface radioProps {
  dataList: Array<RadioItem>
  styleKey: string
  onStyleChange: onStyleChange
  // 某些时候值并不是直接从StyleData中获取的，value值提供了外部定义的扩展
  value?: string | number
}

export default (props: radioProps) => {
  const { dataList, styleKey, onStyleChange, value } = props

  const onRadioChange = (key: string, val: string | number | boolean) => {
    onStyleChange([
      {
        styleKey: key,
        value: String(val),
      },
    ])
  }

  const onRadioItemClick = (
    key: string,
    val: string | number | boolean,
    value: string | number | undefined,
  ) => {
    if (value == val) {
      onStyleChange([
        {
          styleKey: key,
          value: null,
        },
      ])
    }
  }

  return (
    <div className="radiogroup-style">
      <RadioGroup
        value={value}
        optionType="button"
        onChange={(e) => onRadioChange(styleKey, e.target.value)}
        aria-labelledby="groupId"
      >
        {dataList &&
          dataList.map((item: RadioItem) => (
            <Tooltip key={item.value} title={item.tips} placement="top">
              <Radio.Button
                value={item.value}
                onClick={() => onRadioItemClick(styleKey, item.value, value)}
              >
                {item.icon ? (
                  <Icon type={item.icon} size="small"></Icon>
                ) : (
                  item.title
                )}
              </Radio.Button>
            </Tooltip>
          ))}
      </RadioGroup>
    </div>
  )
}
