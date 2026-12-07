import { Select, Slider } from 'antd'
import * as React from 'react'
import InputNumber from '../../../../components/input-number'
import ColorInput from '../../components/color-input'
import NumberInput from '../../components/number'
import Row from '../../components/row'
import Section from '../../components/section'
import { addUnit, isEmptyValue } from '../../utils'
import type { onStyleChange, StyleData } from '../../utils/types'
import { intlLocal } from './locale'

function stringOf(value: unknown) {
  return value == null ? null : String(value)
}

const fontConfig = intlLocal()

interface fontProps {
  styleData: StyleData
  onStyleChange: onStyleChange
  fontPropsConfig?: { fontFamilyList?: { value: string; label: string }[] }
  unit?: string
}
export default (props: fontProps) => {
  const { styleData, onStyleChange, fontPropsConfig } = props
  const defaultFontPropsConfig = {
    // display options
    fontFamilyList: [
      { value: 'Helvetica', label: 'Helvetica' },
      { value: 'Arial', label: 'Arial' },
      { value: 'serif', label: 'serif' },
    ],
  }

  // Merge the config
  const propsConfig = { ...defaultFontPropsConfig, ...fontPropsConfig }

  const { fontWeight, textAlign } = fontConfig

  const onNumberChange = (
    styleKey: string,
    value: number | null,
    unit?: string,
  ) => {
    onStyleChange([
      {
        styleKey,
        value: unit ? addUnit(value, unit) : value,
      },
    ])
  }

  const opacity = Number(styleData.opacity)
  const hasOpacity = !isEmptyValue(styleData.opacity) && !Number.isNaN(opacity)

  return (
    <Section title={fontConfig.title} className="font-style-container">
      <Row title={fontConfig.fontSize} styleKey="fontSize" {...props}>
        <NumberInput
          max={100}
          min={0}
          styleKey="fontSize"
          {...props}
          useComputedStyle={true}
        />
      </Row>
      <Row title={fontConfig.lineHeight} styleKey="lineHeight" {...props}>
        <NumberInput
          min={0}
          styleKey="lineHeight"
          {...props}
          useComputedStyle={true}
        />
      </Row>

      <Row
        title={fontConfig.fontWeight.title}
        styleData={styleData}
        styleKey="fontWeight"
        onStyleChange={onStyleChange}
      >
        <Select
          options={fontWeight.dataList}
          value={styleData.fontWeight}
          allowClear
          onChange={(val) =>
            onStyleChange([{ styleKey: 'fontWeight', value: stringOf(val) }])
          }
        />
      </Row>
      <Row
        title={fontConfig.fontFamily}
        styleData={styleData}
        styleKey="fontFamily"
        onStyleChange={onStyleChange}
      >
        <Select
          options={propsConfig.fontFamilyList}
          value={styleData.fontFamily}
          allowClear
          onChange={(val) =>
            onStyleChange([{ styleKey: 'fontFamily', value: stringOf(val) }])
          }
        />
      </Row>

      <Row title={fontConfig.color} styleKey="color" {...props}>
        <ColorInput styleKey="color" {...props} />
      </Row>

      <Row
        title={textAlign.title}
        dataList={textAlign.dataList}
        styleKey="textAlign"
        {...props}
      />

      <Row title={fontConfig.opacity} styleKey="opacity" {...props}>
        <Slider
          className="ext-slider"
          value={hasOpacity ? opacity * 100 : 0}
          onChange={(val) => onNumberChange('opacity', Number(val) / 100)}
        />
        <InputNumber
          className="ext-slider-input"
          value={hasOpacity ? Math.floor(opacity * 100) : undefined}
          max={100}
          min={0}
          suffix="%"
          onChange={(val) =>
            onNumberChange(
              'opacity',
              isEmptyValue(val) ? null : Number(val) / 100,
            )
          }
        />
      </Row>
    </Section>
  )
}
