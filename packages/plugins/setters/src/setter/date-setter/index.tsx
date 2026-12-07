import { DatePicker, TimePicker } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import * as React from 'react'

dayjs.extend(customParseFormat)

export interface PickerSetterProps<Value, Placeholder = string> {
  value?: unknown
  /** `undefined` when cleared. */
  onChange: (value: Value | undefined) => void
  /** dayjs format of the stored string, an ISO string by default. */
  format?: string
  placeholder?: Placeholder
  disabled?: boolean
}

export type DateSetterProps = PickerSetterProps<string> & { showTime?: boolean }

export type DateRangeSetterProps = PickerSetterProps<
  string[],
  string | [string, string]
> & { showTime?: boolean }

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

export const DateSetter = datePickerSetter()
export const DateYearSetter = datePickerSetter('year')
export const DateMonthSetter = datePickerSetter('month')

export function DateRangeSetter(props: DateRangeSetterProps) {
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

export function TimeSetter(props: PickerSetterProps<string>) {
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
