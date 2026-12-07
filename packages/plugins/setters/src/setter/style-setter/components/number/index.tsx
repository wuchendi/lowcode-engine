import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import { Select } from 'antd'
import * as React from 'react'
import { useEffect, useMemo, useState } from 'react'
import InputNumber from '../../../../components/input-number'
import {
  addUnit,
  getPlaceholderPropertyValue,
  getUnit,
  isCssVarBind,
  isEmptyValue,
  removeUnit,
  unifyStyle,
} from '../../utils'
import type { onStyleChange, StyleData } from '../../utils/types'
import './index.css'

interface numberProps {
  styleKey: string
  styleData: StyleData
  onStyleChange: onStyleChange
  unit?: string | string[]
  min?: number
  max?: number
  style?: React.CSSProperties
  className?: string
  field?: IPublicModelSettingField
  placeholderScale?: number
  defaultPlaceholder?: string
  useComputedStyle?: boolean
  onChangeFunction?: (
    styleKey: string,
    value: number | null | undefined,
    unit?: string,
  ) => void
  multiProp?: number // Index of the item when the value has multiple parts
  /** What the value is, inside the input (`X`, an icon). */
  prefix?: React.ReactNode
}

export default (props: numberProps) => {
  const {
    styleData,
    styleKey,
    unit,
    onStyleChange,
    min,
    max,
    style = {},
    className = '',
    placeholderScale = 1,
    onChangeFunction,
    multiProp,
    defaultPlaceholder,
    prefix,
  } = props

  const [placeholder, setPlaceholder] = useState(defaultPlaceholder)
  const onNumberChange = (
    styleKey: string,
    value: number | null | undefined,
    unit?: string,
  ) => {
    onStyleChange([
      {
        styleKey,
        value:
          value == null ? null : unit ? addUnit(value, unit) : String(value),
      },
    ])
  }

  const initData = (props: numberProps) => {
    const { field, styleKey, useComputedStyle } = props
    if (useComputedStyle && field) {
      const placeholder = getPlaceholderPropertyValue(field, styleKey)

      if (typeof placeholder === 'number' && !isNaN(placeholder)) {
        setPlaceholder(String(placeholder / placeholderScale))
      } else {
        setPlaceholder('auto')
      }
    }
  }

  useEffect(() => {
    initData(props)
  }, [])

  const rawValue = styleData[styleKey]
  let value = unit ? removeUnit(rawValue) : rawValue
  let curUnit = unit ? getUnit(rawValue) || 'px' : ''
  // Same without multiProp; with it, handle the part separately
  if (typeof multiProp === 'number') {
    const part = unifyStyle(String(rawValue ?? ''))?.split(' ')[multiProp]
    if (!part || part === 'auto') {
      value = null
      curUnit = 'px'
    } else {
      curUnit = unit ? getUnit(part) || 'px' : ''
      value = unit ? removeUnit(part) : part
    }
  }
  // Show empty for empty values and 0 for non-numbers
  const numberValue =
    value === null
      ? undefined
      : Number.isNaN(Number(value ?? Number.NaN))
        ? 0
        : Number(value)
  const getInnerAfter = useMemo(() => {
    if (typeof unit === 'string') {
      return unit
    }
    if (!unit) {
      return ''
    }
    const options = unit?.map((item) => {
      return {
        value: item,
        label: item,
      }
    })
    return (
      <Select
        className="ext-number-unit"
        variant="borderless"
        size="small"
        suffixIcon={null}
        popupMatchSelectWidth={false}
        value={curUnit || 'px'}
        onChange={(val) =>
          onChangeFunction
            ? onChangeFunction(styleKey, numberValue, String(val))
            : onNumberChange(styleKey, numberValue, String(val))
        }
        options={options}
      />
    )
  }, [unit])
  const originValue = styleData[styleKey]
  if (isCssVarBind(originValue)) {
    return (
      <div className="ext-css-variable-ghost" title={String(originValue)}>
        {originValue}
      </div>
    )
  }
  return (
    <InputNumber
      style={style}
      className={className}
      controls={false}
      value={numberValue}
      min={isEmptyValue(min) ? Number.MIN_SAFE_INTEGER : min}
      max={isEmptyValue(max) ? Number.MAX_SAFE_INTEGER : max}
      onChange={(input) => {
        const val = input == null ? undefined : Number(input)
        return onChangeFunction
          ? onChangeFunction(styleKey, val, curUnit)
          : onNumberChange(styleKey, val, curUnit)
      }}
      prefix={prefix}
      suffix={getInnerAfter || undefined}
      placeholder={placeholder}
    />
  )
}
