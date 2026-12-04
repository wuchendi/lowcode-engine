import classNames from 'classnames'
import * as React from 'react'
import type { onStyleChange, RadioItem, StyleData } from '../../utils/types'
import RadioGroup from '../radio-group'

import './index.css'

interface rowProps {
  /** The label; `' '` keeps the label column empty (a follow-up row). */
  title?: string
  children?: React.ReactNode
  // Without styleData, the radio group becomes uncontrolled
  styleData?: StyleData
  dataList?: Array<RadioItem>
  styleKey: string
  onStyleChange: onStyleChange
  value?: string | null
  contentStyle?: React.CSSProperties
}

/** A label and its editor, laid out like the inline fields of the settings pane. */
export default (props: rowProps) => {
  const {
    title,
    dataList,
    styleKey,
    children,
    styleData,
    contentStyle,
    value,
  } = props
  return (
    <div className="row-container">
      {title !== undefined && (
        <div
          className={classNames('row-title', {
            active: !!styleData?.[styleKey],
          })}
          title={title.trim() || undefined}
        >
          {title}
        </div>
      )}

      <div className="row-content" style={contentStyle}>
        {children ?? (
          <RadioGroup
            {...props}
            dataList={dataList ?? []}
            // Distinguish style values from plain values; values from styleData are objects
            value={typeof value != 'string' ? styleData?.[styleKey] : value}
          />
        )}
      </div>
    </div>
  )
}
