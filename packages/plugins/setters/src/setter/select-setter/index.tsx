import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import { Select } from 'antd'
import React from 'react'
import { intl } from '../../locale'

interface SelectSetterProps extends SetterProps {
  mode?: 'single' | 'multiple' | 'tag'
  options?: any[]
  /**
   * Whether the dropdown is searchable
   */
  showSearch?: boolean
  // Whether the value can be cleared
  hasClear?: boolean
}

const formateOptions = (options: any[]) => {
  return options.map((item: any) => {
    if (item.children) {
      const children = item.children.map((child: any) => {
        return {
          label: child.title || child.label || '-',
          value: child.value,
          disabled: child.disabled || false,
        }
      })
      return {
        label: item.title || item.label || '-',
        children,
      }
    } else {
      return {
        label: item.title || item.label || '-',
        value: item.value,
        disabled: item.disabled || false,
      }
    }
  })
}

const SelectSetter = ({
  value,
  onChange,
  mode,
  options = [{ label: '-', value: '' }],
  placeholder = intl('SelectPlaceholder'),
  showSearch,
  hasClear,
}: SelectSetterProps) => (
  <Select
    value={value}
    placeholder={placeholder}
    options={formateOptions(options)}
    mode={mode === 'single' ? undefined : mode === 'tag' ? 'tags' : mode}
    onChange={(val) => onChange(val)}
    style={{ width: '100%' }}
    showSearch={showSearch}
    allowClear={hasClear}
  />
)

export default defineSetter({ name: 'SelectSetter', component: SelectSetter })
