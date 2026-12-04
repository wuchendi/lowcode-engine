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
  // Sometimes the value does not come from StyleData directly; value allows an external override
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
        block
        value={value}
        optionType="button"
        onChange={(e) => onRadioChange(styleKey, e.target.value)}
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
