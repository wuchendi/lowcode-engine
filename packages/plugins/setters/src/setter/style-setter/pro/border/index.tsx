import { Button, Select, Slider } from 'antd'
import * as React from 'react'
import { useEffect, useState } from 'react'
import ColorInput from '../../components/color-input'
import Icon from '../../components/icon'
import NumberInput from '../../components/number'
import Row from '../../components/row'
import Section from '../../components/section'
import { addUnit, removeUnit, unifyStyle } from '../../utils'
import type { onStyleChange, StyleChange, StyleData } from '../../utils/types'
import { intlLocal } from './locale'
import './index.css'

const borderConfig = intlLocal()

const BORDER_MAX = 30

enum BorderRadiusType {
  fixedBorder = 'fixedBorder',
  partBorder = 'partBorder',
}

const BorderDirectionMap = {
  borderLeft: 'borderLeft',
  borderRight: 'borderRight',
  borderTop: 'borderTop',
  borderBottom: 'borderBottom',
  // border:'border'
}

const borderRadiusMap = {
  borderRadius: 'borderRadius',
  borderTopLeftRadius: 'borderTopLeftRadius',
  borderTopRightRadius: 'borderTopRightRadius',
  borderBottomLeftRadius: 'borderBottomLeftRadius',
  borderBottomRightRadius: 'borderBottomRightRadius',
}

interface fontProps {
  styleData: StyleData
  onStyleChange: onStyleChange
  unit?: string
}
export default (props: fontProps) => {
  const { styleData, onStyleChange, unit } = props
  const { borderType, borderStyle, shadowType } = borderConfig
  const [selBorderType, setSelBorderType] = useState<string | null>(null)
  const [borderDirection, setBorderDirection] = useState<string | null>(null)
  const [shadow, setShadow] = useState('')
  useEffect(() => {
    if (!borderDirection) {
      for (let key in styleData) {
        for (let borderDirectionKey in BorderDirectionMap) {
          if (key.indexOf(borderDirectionKey) >= 0) {
            setBorderDirection(borderDirectionKey)
            break
          }
          if (styleData['border']) {
            setBorderDirection('border')
            break
          }
        }
      }
    }

    // Determine the border-radius type
    if (styleData[borderRadiusMap.borderRadius]) {
      setSelBorderType(BorderRadiusType.fixedBorder)
    } else if (
      styleData[borderRadiusMap.borderBottomLeftRadius] ||
      styleData[borderRadiusMap.borderBottomRightRadius] ||
      styleData[borderRadiusMap.borderTopLeftRadius] ||
      styleData[borderRadiusMap.borderTopRightRadius]
    ) {
      setSelBorderType(BorderRadiusType.partBorder)
    }
    // Initial bound style
    if (styleData['boxShadow']) {
      const bgSizeArray = unifyStyle(String(styleData['boxShadow']))?.split(' ')
      if (bgSizeArray?.[0] === 'inset') {
        setShadow('insetShadow')
      } else {
        setShadow('outerShadow')
      }
    } else {
      setShadow('')
    }
  }, [styleData])

  const onChangeBorderType = (styleDataList: StyleChange[]) => {
    const styleKey = styleDataList[0]?.value
    setSelBorderType(styleKey == null ? null : String(styleKey))
  }

  const onRangeChange = (styleKey: string, value: number, unit?: string) => {
    // Clear the partBorder radius settings to avoid conflicts; easy to miss

    onStyleChange([
      {
        styleKey,
        value: unit ? addUnit(value, unit) : value,
      },
      {
        styleKey: borderRadiusMap.borderBottomLeftRadius,
        value: null,
      },
      {
        styleKey: borderRadiusMap.borderBottomRightRadius,
        value: null,
      },
      {
        styleKey: borderRadiusMap.borderTopLeftRadius,
        value: null,
      },
      {
        styleKey: borderRadiusMap.borderTopRightRadius,
        value: null,
      },
    ])
  }

  const onIconClick = (styleKey: string) => {
    setBorderDirection(styleKey)
  }

  const onPartBorderRadiusChange = (
    styleKey: string,
    value: number | null | undefined,
    unit: string | undefined,
    styleData: StyleData,
  ) => {
    const styleDataList: StyleChange[] = [
      {
        styleKey,
        value: unit ? addUnit(value, unit) : value,
      },
    ]
    if (styleData['borderRadius']) {
      styleDataList.push({
        styleKey: 'borderRadius',
        value: null,
      })
    }
    onStyleChange(styleDataList)
  }

  const onBorderTypeChange = (styleKey: string, value: string | null) => {
    onStyleChange([
      {
        styleKey,
        value,
      },
    ])
  }
  const onBoxShadowChange = (
    styleKey: string,
    value: string | number | null | undefined,
    index?: number,
    unit?: string,
    shadowPosition?: string,
    isColor?: boolean,
  ) => {
    const bgSizeArray = styleData[styleKey]
      ? unifyStyle(String(styleData[styleKey]))?.split(' ')
      : ['0', '0', '0', '0', '#000']
    if (shadowPosition === 'outerShadow') {
      if (bgSizeArray?.[0] === 'inset') {
        bgSizeArray.shift()
      }
    } else if (shadowPosition === 'insetShadow') {
      if (bgSizeArray?.[0] !== 'inset') {
        bgSizeArray?.unshift('inset')
      }
    }
    if (bgSizeArray?.[0] === 'inset') {
      setShadow('insetShadow')
    } else {
      setShadow('outerShadow')
    }
    let unifiedValue = value
    if (!value && isColor) {
      unifiedValue = '#000'
    }
    if (unifiedValue === null || unifiedValue === undefined || !bgSizeArray)
      return
    if (index !== undefined && index !== null) {
      bgSizeArray[index] = unit
        ? (addUnit(unifiedValue, unit) ?? '')
        : String(unifiedValue)
    }
    onStyleChange([{ styleKey, value: bgSizeArray.join(' ') }])
  }
  //insetShadow prepends the inset keyword, shifting every shadow part index by 1
  const insetBoxShadowShift = shadow === 'insetShadow' ? 1 : 0
  return (
    <Section title={borderConfig.title} className="border-style-container">
      <Row
        title={borderType.title}
        dataList={borderType.dataList}
        styleKey={'borderType'}
        {...props}
        onStyleChange={onChangeBorderType}
        value={selBorderType}
      />

      {selBorderType == 'fixedBorder' && (
        <Row title=" " styleKey="borderRadius" {...props}>
          <Slider
            className="ext-slider"
            max={BORDER_MAX}
            value={removeUnit(styleData.borderRadius) ?? undefined}
            onChange={(val) => onRangeChange('borderRadius', Number(val), unit)}
          />
          <NumberInput
            className="ext-slider-input"
            styleKey="borderRadius"
            {...props}
            max={BORDER_MAX}
          />
        </Row>
      )}
      {selBorderType == 'partBorder' && (
        <>
          <Row title=" " styleKey="borderRadius" {...props}>
            <NumberInput
              max={BORDER_MAX}
              min={0}
              styleKey={borderRadiusMap.borderTopLeftRadius}
              {...props}
              prefix={<Icon type="icon-radius-upleft" />}
              onChangeFunction={(styleKey, val, unit) =>
                onPartBorderRadiusChange(styleKey, val, unit, styleData)
              }
            />
            <NumberInput
              max={BORDER_MAX}
              min={0}
              styleKey={borderRadiusMap.borderTopRightRadius}
              {...props}
              prefix={<Icon type="icon-radius-upright" />}
              onChangeFunction={(styleKey, val, unit) =>
                onPartBorderRadiusChange(styleKey, val, unit, styleData)
              }
            />
          </Row>
          <Row title=" " styleKey="borderRadius" {...props}>
            <NumberInput
              max={BORDER_MAX}
              min={0}
              styleKey={borderRadiusMap.borderBottomLeftRadius}
              {...props}
              prefix={<Icon type="icon-radius-bottomleft" />}
              onChangeFunction={(styleKey, val, unit) =>
                onPartBorderRadiusChange(styleKey, val, unit, styleData)
              }
            />
            <NumberInput
              max={BORDER_MAX}
              min={0}
              styleKey={borderRadiusMap.borderBottomRightRadius}
              {...props}
              prefix={<Icon type="icon-radius-bottomright" />}
              onChangeFunction={(styleKey, val, unit) =>
                onPartBorderRadiusChange(styleKey, val, unit, styleData)
              }
            />
          </Row>
        </>
      )}
      <Row title={borderConfig.title} styleKey="border" {...props}>
        <div className="ext-border-directions">
          <Button
            size="small"
            aria-label="borderTop"
            style={{ gridArea: 'top' }}
            color={borderDirection === 'borderTop' ? 'primary' : 'default'}
            variant={borderDirection === 'borderTop' ? 'filled' : 'text'}
            icon={<Icon type="icon--shangbiankuang" />}
            onClick={() => onIconClick('borderTop')}
          />
          <Button
            size="small"
            aria-label="borderLeft"
            style={{ gridArea: 'left' }}
            color={borderDirection === 'borderLeft' ? 'primary' : 'default'}
            variant={borderDirection === 'borderLeft' ? 'filled' : 'text'}
            icon={<Icon type="icon--zuobiankuang" />}
            onClick={() => onIconClick('borderLeft')}
          />
          <Button
            size="small"
            aria-label="border"
            style={{ gridArea: 'all' }}
            color={borderDirection === 'border' ? 'primary' : 'default'}
            variant={borderDirection === 'border' ? 'filled' : 'text'}
            icon={<Icon type="icon--quanbubiankuang" />}
            onClick={() => onIconClick('border')}
          />
          <Button
            size="small"
            aria-label="borderRight"
            style={{ gridArea: 'right' }}
            color={borderDirection === 'borderRight' ? 'primary' : 'default'}
            variant={borderDirection === 'borderRight' ? 'filled' : 'text'}
            icon={<Icon type="icon--youbiankuang" />}
            onClick={() => onIconClick('borderRight')}
          />
          <Button
            size="small"
            aria-label="borderBottom"
            style={{ gridArea: 'bottom' }}
            color={borderDirection === 'borderBottom' ? 'primary' : 'default'}
            variant={borderDirection === 'borderBottom' ? 'filled' : 'text'}
            icon={<Icon type="icon--xiabiankuang" />}
            onClick={() => onIconClick('borderBottom')}
          />
        </div>
        {borderDirection && (
          <div className="ext-border-values">
            <NumberInput
              min={0}
              max={30}
              styleKey={borderDirection + 'Width'}
              {...props}
            />
            <ColorInput styleKey={borderDirection + 'Color'} {...props} />
            <Select
              allowClear
              value={styleData[`${borderDirection}Style`]}
              onChange={(value) => {
                onBorderTypeChange(
                  `${borderDirection}Style`,
                  value == null ? null : String(value),
                )
              }}
              options={['solid', 'dashed', 'dotted'].map((value) => ({
                label: value,
                value,
              }))}
            />
          </div>
        )}
      </Row>
      <Row
        title={shadowType.title}
        dataList={shadowType.dataList}
        styleKey={'shadowType'}
        {...props}
        onStyleChange={(type) => {
          const shadowPosition = type[0]?.value
          onBoxShadowChange(
            'boxShadow',
            shadowPosition,
            undefined,
            undefined,
            shadowPosition == null ? undefined : String(shadowPosition),
          )
        }}
        value={shadow}
      />
      <Row title={borderConfig.shadowColor} styleKey="boxShadow" {...props}>
        <ColorInput
          {...props}
          styleKey="boxShadow"
          color={
            String(styleData['boxShadow'] ?? '').split(' ')[
              insetBoxShadowShift + 4
            ] ?? ''
          }
          onStyleChange={(color) => {
            onBoxShadowChange(
              'boxShadow',
              color?.[0].value,
              insetBoxShadowShift + 4,
              undefined,
              undefined,
              true,
            )
          }}
        />
      </Row>
      <Row title=" " styleKey="boxShadow" {...props}>
        <NumberInput
          styleKey="boxShadow"
          {...props}
          prefix={'X'}
          onChangeFunction={(styleKey, val, unit) =>
            onBoxShadowChange(styleKey, val, insetBoxShadowShift + 0, unit)
          }
          multiProp={insetBoxShadowShift + 0}
          defaultPlaceholder={'0'}
        />
        <NumberInput
          styleKey="boxShadow"
          {...props}
          prefix={'Y'}
          onChangeFunction={(styleKey, val, unit) =>
            onBoxShadowChange(styleKey, val, insetBoxShadowShift + 1, unit)
          }
          multiProp={insetBoxShadowShift + 1}
          defaultPlaceholder={'0'}
        />
      </Row>
      <Row title=" " styleKey="boxShadow" {...props}>
        <NumberInput
          min={2}
          styleKey="boxShadow"
          {...props}
          prefix={borderConfig.blur}
          onChangeFunction={(styleKey, val, unit) =>
            onBoxShadowChange(styleKey, val, insetBoxShadowShift + 2, unit)
          }
          multiProp={insetBoxShadowShift + 2}
          defaultPlaceholder={'0'}
        />
        <NumberInput
          min={3}
          styleKey="boxShadow"
          {...props}
          prefix={borderConfig.spread}
          onChangeFunction={(styleKey, val, unit) =>
            onBoxShadowChange(styleKey, val, insetBoxShadowShift + 3, unit)
          }
          multiProp={insetBoxShadowShift + 3}
          defaultPlaceholder={'0'}
        />
      </Row>
    </Section>
  )
}
