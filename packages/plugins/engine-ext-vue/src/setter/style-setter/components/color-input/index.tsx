import { Input, Popover } from 'antd'
import * as React from 'react'
import type { ColorResult } from 'react-color'
import { SketchPicker } from 'react-color'
import type { onStyleChange, StyleData } from '../../utils/types'

import './index.css'

interface ColorInputProps {
  styleKey: string
  styleData: StyleData
  onStyleChange: onStyleChange
  inputWidth?: string
  color?: string
}

export default class ColorSetter extends React.Component<ColorInputProps> {
  inputChange = (input: string | number) => {
    const color = String(input)
    const { onStyleChange, styleKey } = this.props
    if (color == '') {
      onStyleChange([
        {
          styleKey,
          value: null,
        },
      ])
    }
  }

  handleChange = (color: ColorResult) => {
    const { onStyleChange, styleKey } = this.props
    const { rgb, hex } = color
    const { r, g, b, a } = rgb
    if (a === 1) {
      onStyleChange([
        {
          styleKey,
          value: hex,
        },
      ])
    } else {
      onStyleChange([
        {
          styleKey,
          value: `rgba(${r},${g},${b},${a})`,
        },
      ])
    }
  }

  render() {
    const { styleKey, styleData, inputWidth = '108px' } = this.props
    const color = this.props.color || String(styleData[styleKey] ?? '')
    return (
      <Popover
        trigger="click"
        placement="bottomRight"
        styles={{ container: { padding: 0 } }}
        content={
          <SketchPicker
            width="250px"
            color={color}
            onChange={this.handleChange}
          />
        }
      >
        <Input
          className="lowcode-setter-color"
          style={{ width: inputWidth }}
          allowClear
          prefix={
            <div className="color-box" style={{ backgroundColor: color }} />
          }
          onChange={(e) => this.inputChange(e.target.value)}
          value={color}
        />
      </Popover>
    )
  }
}
