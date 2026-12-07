import { Button, Input, Slider } from 'antd'
import React, { useEffect, useState } from 'react'
import InputNumber from '../../../../components/input-number'
import ColorInput from '../../components/color-input'
import Icon from '../../components/icon'
import NumberInput from '../../components/number'
import Row from '../../components/row'
import Section from '../../components/section'
import { addUnit, isCssVarBind, isEmptyValue, unifyStyle } from '../../utils'
import type { onStyleChange, StyleChange, StyleData } from '../../utils/types'
import { intlLocal } from './locale'
import './index.css'
import { backgroundSizeMap } from './constant'

const backgroundConfig = intlLocal()

function stringOf(value: unknown) {
  return value == null ? null : String(value)
}

/** The two values of a `background-size` / `background-position`. */
function sizeParts(value: string | number | undefined) {
  return value
    ? (unifyStyle(String(value))?.split(' ') ?? [])
    : ['auto', 'auto']
}
interface fontProps {
  styleData: StyleData
  onStyleChange: onStyleChange
  unit?: string
}
export default (props: fontProps) => {
  const { onStyleChange, styleData } = props
  const {
    backgroundType,
    backgroundSize,
    backgroundPosition,
    backgroundRepeat,
  } = backgroundConfig
  const [bgType, setBgType] = useState<string | null>(null)
  const [bgSizeType, setBgSizeType] = useState<string | null>(null)
  const [bgRepeatType, setBgRepeatType] = useState<string | null>(null)
  const [bgPositionType, setBgPositionType] = useState<string>()
  // Background type change
  const onBgTypeChange = (styleDataList: StyleChange[]) => {
    setBgType(stringOf(styleDataList[0]?.value))
  }
  // Background image change
  const onBgImageChange = (value: string | number) => {
    onStyleChange([
      {
        styleKey: 'backgroundImage',
        value: formatBgImgUrl(String(value)),
      },
    ])
  }
  // backgroundSize type change
  const onBgSizeTypeChange = (styleDataList: StyleChange[]) => {
    const backgroundSize = 'backgroundSize'
    onStyleChange([
      {
        styleKey: backgroundSize,
        value: null,
      },
    ])
    if (styleDataList) {
      const value = styleDataList[0]?.value
      setBgSizeType(stringOf(value))
      if (value != backgroundSizeMap.default) {
        onStyleChange([
          {
            styleKey: backgroundSize,
            value,
          },
        ])
      }
    }
  }
  // backgroundSize value change
  const onBgSizeChange = (
    styleKey: string,
    value: number | null | undefined,
    unit: string | undefined,
    styleData: StyleData,
    direction: string,
  ) => {
    const [width = 'auto', height = 'auto'] = sizeParts(styleData[styleKey])
    let styleDataList: StyleChange[]
    if (styleData) {
      let unifiedValue = unit ? addUnit(value, unit) : value
      if (unifiedValue === null || unifiedValue === undefined)
        unifiedValue = 'auto' // Empty style defaults to auto
      if (direction === 'width') {
        styleDataList = [
          {
            styleKey,
            value:
              unifiedValue !== 'auto' || height !== 'auto'
                ? `${unifiedValue} ${height}`
                : null, // Remove the style when both are auto
          },
        ]
      } else {
        styleDataList = [
          {
            styleKey,
            value:
              unifiedValue !== 'auto' || width !== 'auto'
                ? `${width} ${unifiedValue}`
                : null,
          },
        ]
      }
      onStyleChange(styleDataList)
    }
  }
  // backgroundRepeat change
  const onBgRepeatChange = (styleDataList: StyleChange[]) => {
    if (styleDataList) {
      const value = styleDataList[0]?.value
      setBgRepeatType(stringOf(value))
      onStyleChange([
        {
          styleKey: 'backgroundRepeat',
          value,
        },
      ])
    }
  }

  // backgroundPosition change
  const onBgPositionChange = (
    styleKey: string,
    value: number | null | undefined,
    unit: string | undefined,
    styleData: StyleData,
    direction: string,
  ) => {
    const [width = 'auto', height = 'auto'] = sizeParts(styleData[styleKey])
    let styleDataList: StyleChange[]
    if (styleData) {
      let unifiedValue = value == null ? '' : String(value)
      // Append the unit to non-zero numbers
      if (/^-?[0-9]\d*$/.test(unifiedValue)) unifiedValue += unit ?? ''
      if (
        unifiedValue.replace(/\s*/g, '') === '' // Whitespace and empty strings count as empty
      ) {
        unifiedValue = 'auto'
      }
      if (direction === 'horizontal') {
        styleDataList = [
          {
            styleKey,
            value:
              unifiedValue !== 'auto' || height !== 'auto'
                ? `${unifiedValue} ${height}`
                : null,
          },
        ]
      } else {
        styleDataList = [
          {
            styleKey,
            value:
              unifiedValue !== 'auto' || width !== 'auto'
                ? `${width} ${unifiedValue}`
                : null,
          },
        ]
      }
      onStyleChange(styleDataList)
    }
  }
  // Opacity change
  const onOpacityChange = (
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
  const initData = () => {
    if (styleData.backgroundColor) {
      setBgType('color')
    } else if (styleData.backgroundImage) {
      setBgType('bgImg')
    } else {
      setBgType(null)
    }
    setBgRepeatType(stringOf(styleData.backgroundRepeat))
    const bgSizeType =
      styleData.backgroundSize === backgroundSizeMap.contain ||
      styleData.backgroundSize === backgroundSizeMap.cover
        ? styleData.backgroundSize
        : backgroundSizeMap.default
    setBgSizeType(bgSizeType)
    const chosenItem = backgroundPosition.dataList.find((item) => {
      return item.position === styleData.backgroundPosition
    })
    setBgPositionType(chosenItem?.title)
  }

  useEffect(() => {
    initData()
  }, [styleData])
  const formatBgImgUrl = (url: string) => {
    if (url && url != '') {
      return `url(${url})`
    } else {
      return null
    }
  }

  const backToBgImgUrl = (styleUrl: string | number | undefined) => {
    if (typeof styleUrl === 'string' && styleUrl) {
      const newUrl = styleUrl.substring(
        styleUrl.indexOf('(') + 1,
        styleUrl.indexOf(')'),
      )

      return newUrl
    } else {
      return ''
    }
  }
  const opacity = Number(styleData.opacity)
  const hasOpacity = !isEmptyValue(styleData.opacity) && !Number.isNaN(opacity)
  return (
    <Section
      title={backgroundConfig.title}
      className="background-style-container"
    >
      <Row
        title={backgroundType.title}
        dataList={backgroundType.dataList}
        styleKey=""
        {...props}
        onStyleChange={onBgTypeChange}
        value={bgType}
      />

      {bgType == 'color' && (
        <Row
          title={backgroundConfig.color}
          styleKey="backgroundColor"
          {...props}
        >
          <ColorInput styleKey="backgroundColor" {...props} />
        </Row>
      )}

      {bgType == 'bgImg' && (
        <Row
          title={backgroundConfig.image}
          styleKey="backgroundImage"
          {...props}
        >
          <Input
            prefix={<Icon type="icon-suffix-url" />}
            placeholder={backgroundConfig.inputPlaceholder}
            value={backToBgImgUrl(styleData.backgroundImage)}
            onChange={(e) => onBgImageChange(e.target.value)}
          />
        </Row>
      )}

      {bgType == 'bgImg' && (
        <>
          <Row
            title={backgroundSize.title}
            dataList={backgroundSize.dataList}
            styleKey=""
            {...props}
            onStyleChange={onBgSizeTypeChange}
            value={bgSizeType}
          />
          {bgSizeType == backgroundSizeMap.default && (
            <Row title=" " styleKey="backgroundSize" {...props}>
              <NumberInput
                min={0}
                styleKey="backgroundSize"
                {...props}
                prefix={backgroundConfig.width}
                unit={['px', '%']}
                onChangeFunction={(styleKey, val, unit) =>
                  onBgSizeChange(styleKey, val, unit, styleData, 'width')
                }
                multiProp={0}
                defaultPlaceholder={'auto'}
              />
              <NumberInput
                min={0}
                styleKey="backgroundSize"
                {...props}
                prefix={backgroundConfig.height}
                unit={['px', '%']}
                onChangeFunction={(styleKey, val, unit) =>
                  onBgSizeChange(styleKey, val, unit, styleData, 'height')
                }
                multiProp={1}
                defaultPlaceholder={'auto'}
              />
            </Row>
          )}
          <Row
            title={backgroundPosition.title}
            styleKey="backgroundPosition"
            {...props}
          >
            <div className="ext-position-grid">
              {backgroundPosition.dataList.map((item) => (
                <Button
                  key={item.title}
                  size="small"
                  aria-label={item.title}
                  color={bgPositionType === item.title ? 'primary' : 'default'}
                  variant={bgPositionType === item.title ? 'filled' : 'text'}
                  icon={<Icon type={item.icon} />}
                  onClick={() => {
                    setBgPositionType(item.title)
                    onStyleChange([
                      { styleKey: 'backgroundPosition', value: item.position },
                    ])
                  }}
                />
              ))}
            </div>
            <div className="ext-position-values">
              <NumberInput
                styleKey="backgroundPosition"
                {...props}
                prefix={backgroundConfig.left}
                unit={['px', '%']}
                onChangeFunction={(styleKey, val, unit) =>
                  onBgPositionChange(
                    styleKey,
                    val,
                    unit,
                    styleData,
                    'horizontal',
                  )
                }
                multiProp={0}
                defaultPlaceholder={'auto'}
              />
              <NumberInput
                min={-10}
                styleKey="backgroundPosition"
                {...props}
                prefix={backgroundConfig.top}
                unit={['px', '%']}
                onChangeFunction={(styleKey, val, unit) =>
                  onBgPositionChange(styleKey, val, unit, styleData, 'verticle')
                }
                multiProp={1}
                defaultPlaceholder={'auto'}
              />
            </div>
          </Row>
          <Row
            title={backgroundRepeat.title}
            dataList={backgroundRepeat.dataList}
            styleKey=""
            {...props}
            onStyleChange={onBgRepeatChange}
            value={bgRepeatType}
          />
        </>
      )}

      <Row title={backgroundConfig.opacity} styleKey="opacity" {...props}>
        <Slider
          className="ext-slider"
          disabled={isCssVarBind(styleData.opacity)}
          value={hasOpacity ? opacity * 100 : 0}
          onChange={(val) => onOpacityChange('opacity', Number(val) / 100)}
        />
        <InputNumber
          className="ext-slider-input"
          value={
            hasOpacity && !isCssVarBind(styleData.opacity)
              ? Math.floor(opacity * 100)
              : undefined
          }
          disabled={isCssVarBind(styleData.opacity)}
          max={100}
          min={0}
          onChange={(val) =>
            onOpacityChange(
              'opacity',
              isEmptyValue(val) ? null : Number(val) / 100,
            )
          }
          suffix="%"
        />
      </Row>
    </Section>
  )
}
