import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import { DatePicker, TimePicker } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import * as React from 'react'

dayjs.extend(customParseFormat)

interface PickerSetterProps<T = string> extends SetterProps<T> {
  /** dayjs format of the stored string, an ISO string by default. */
  format?: string
  disabled?: boolean
}

interface DateSetterProps extends PickerSetterProps {
  showTime?: boolean
}

interface DateRangeSetterProps
  extends Omit<PickerSetterProps<string[]>, 'placeholder'> {
  placeholder?: string | [string, string]
  showTime?: boolean
}

/** A date of the schema; `null` (an empty picker) when it is not one. */
function toDayjs(value: unknown, format?: string): Dayjs | null {
  if (!value || (typeof value !== 'string' && typeof value !== 'number')) {
    return null
  }
  const date = format
    ? // Strict, or another format reads as some other date. Not with an
      // offset: a date of another time zone never formats back the same.
      dayjs(String(value), format, !format.includes('Z'))
    : dayjs(value)
  return date.isValid() ? date : null
}

function datePickerSetter(picker?: 'year' | 'month') {
  return function DatePickerSetter(props: DateSetterProps) {
    const { value, onChange, format, showTime, placeholder, disabled } = props
    return (
      <DatePicker
        style={{ width: '100%' }}
        picker={picker}
        showTime={showTime}
        format={format}
        placeholder={placeholder}
        disabled={disabled}
        value={toDayjs(value, format)}
        onChange={(date) => onChange(date?.format(format))}
      />
    )
  }
}

export const DateSetter = defineSetter({
  name: 'DateSetter',
  title: { type: 'i18n', 'zh-CN': '日期', 'en-US': 'Date' },
  valueTypes: ['string'],
  component: datePickerSetter(),
})

export const DateYearSetter = defineSetter({
  name: 'DateYearSetter',
  title: { type: 'i18n', 'zh-CN': '年份', 'en-US': 'Year' },
  valueTypes: ['string'],
  component: datePickerSetter('year'),
})

export const DateMonthSetter = defineSetter({
  name: 'DateMonthSetter',
  title: { type: 'i18n', 'zh-CN': '月份', 'en-US': 'Month' },
  valueTypes: ['string'],
  component: datePickerSetter('month'),
})

function DateRange(props: DateRangeSetterProps) {
  const { value, onChange, format, showTime, placeholder, disabled } = props
  const [start, end] = Array.isArray(value) ? value : []
  return (
    <DatePicker.RangePicker
      style={{ width: '100%' }}
      showTime={showTime}
      format={format}
      placeholder={
        typeof placeholder === 'string'
          ? [placeholder, placeholder]
          : placeholder
      }
      disabled={disabled}
      value={[toDayjs(start, format), toDayjs(end, format)]}
      onChange={(dates) => {
        const [from, to] = dates ?? []
        onChange(
          from && to ? [from.format(format), to.format(format)] : undefined,
        )
      }}
    />
  )
}

export const DateRangeSetter = defineSetter({
  name: 'DateRangeSetter',
  title: { type: 'i18n', 'zh-CN': '日期范围', 'en-US': 'Date range' },
  valueTypes: ['array'],
  component: DateRange,
})

function Time(props: PickerSetterProps) {
  const { value, onChange, placeholder, disabled } = props
  const format = props.format ?? 'HH:mm:ss'
  return (
    <TimePicker
      style={{ width: '100%' }}
      format={format}
      placeholder={placeholder}
      disabled={disabled}
      value={toDayjs(value, format)}
      onChange={(time) => onChange(time?.format(format))}
    />
  )
}

export const TimeSetter = defineSetter({
  name: 'TimePicker',
  title: { type: 'i18n', 'zh-CN': '时间', 'en-US': 'Time' },
  valueTypes: ['string'],
  component: Time,
})
