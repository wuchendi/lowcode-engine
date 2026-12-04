import * as React from 'react'
import ColorPickerInput from '../../components/color-picker-input'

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
  render() {
    const { setterValue } = this.state
    return (
      <ColorPickerInput
        className="lowcode-setter-color"
        value={setterValue ?? ''}
        onChange={this.props.onChange}
      />
    )
  }
}
