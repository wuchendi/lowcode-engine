import { Input, Popover } from 'antd'
import * as React from 'react'
import { SketchPicker } from 'react-color'
import './index.css'

interface ColorSetterProps {
  value: string
  onChange: (val: any) => void
  defaultValue: string
}
interface ColorSetterState {
  setterValue: string | null
}
export default class ColorSetter extends React.Component<
  ColorSetterProps,
  ColorSetterState
> {
  static displayName = 'ColorSetter'
  constructor(props: ColorSetterProps) {
    super(props)
    this.state = {
      setterValue: null,
    }
  }
  static getDerivedStateFromProps(
    nextProps: ColorSetterProps,
    prevState: ColorSetterState,
  ): any {
    const { value, defaultValue } = nextProps
    if (prevState.setterValue == null) {
      if (value == undefined && defaultValue) {
        return {
          setterValue: defaultValue,
        }
      }
    }
    return {
      setterValue: value,
    }
  }
  handleChange = (color: any) => {
    const { onChange } = this.props
    const { rgb, hex } = color
    const { r, g, b, a } = rgb
    if (a === 1) {
      onChange(hex)
    } else {
      onChange(`rgba(${r},${g},${b},${a})`)
    }
  }

  render() {
    const { setterValue } = this.state
    const { onChange } = this.props
    return (
      <Popover
        trigger="click"
        placement="bottomRight"
        styles={{ container: { padding: 0 } }}
        content={
          <SketchPicker
            color={setterValue ?? undefined}
            onChange={this.handleChange}
          />
        }
      >
        <Input
          className="lowcode-setter-color"
          style={{ width: '100%' }}
          prefix={
            <div
              className="color-box"
              style={{ backgroundColor: setterValue ?? undefined }}
            />
          }
          value={setterValue ?? ''}
          onChange={(e) => onChange(e.target.value)}
        />
      </Popover>
    )
  }
}
