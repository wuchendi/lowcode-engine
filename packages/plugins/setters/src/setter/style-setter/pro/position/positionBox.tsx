import * as React from 'react'
import Row from '../../components/row'
import { addUnit, removeUnit } from '../../utils'
import type { onStyleChange, StyleChange, StyleData } from '../../utils/types'
import { BoxInput } from '../layout/LayoutInput'
import { intlLocal } from './locale'
import './index.css'

const KEY_ARROW_DOWN = 'ArrowDown'
const KEY_ARROW_UP = 'ArrowUp'

interface positionBoxProps {
  styleData: StyleData
  onStyleChange: onStyleChange
  unit?: string
}

const positionConfig = intlLocal()

export default (props: positionBoxProps) => {
  const { onStyleChange, styleData, unit = 'px' } = props
  const { positionTemplete } = positionConfig
  const onInputChange = (
    styleKey: string,
    input: string | number | undefined,
  ) => {
    const value = String(input ?? '')
    if (value != '') {
      // Check whether it is a number
      if (!isNaN(parseInt(value))) {
        onStyleChange([
          {
            styleKey,
            value: addUnit(value, unit),
          },
        ])
      }
    } else {
      onStyleChange([
        {
          styleKey,
          value: null,
        },
      ])
    }
  }

  const onInputKeyDown = (key: string, styleKey: string) => {
    const { onStyleChange, unit = 'px', styleData } = props
    const value = styleData[styleKey] || 0
    if (key == KEY_ARROW_DOWN) {
      onStyleChange([
        {
          styleKey,
          value: addUnit(parseInt(String(value)) - 1, unit),
        },
      ])
    } else if (key == KEY_ARROW_UP) {
      onStyleChange([
        {
          styleKey,
          value: addUnit(parseInt(String(value)) + 1, unit),
        },
      ])
    }
  }

  const onPositionTempleteChange = (styleDataList: StyleChange[]) => {
    // Parse the template value
    styleDataList.map((item) => {
      if (item.value == 'topLeft') {
        onStyleChange([
          {
            styleKey: 'top',
            value: 0,
          },
          {
            styleKey: 'left',
            value: 0,
          },
          {
            styleKey: 'bottom',
            value: null,
          },
          {
            styleKey: 'right',
            value: null,
          },
        ])
      } else if (item.value === 'topRight') {
        onStyleChange([
          {
            styleKey: 'top',
            value: 0,
          },
          {
            styleKey: 'left',
            value: null,
          },
          {
            styleKey: 'bottom',
            value: null,
          },
          {
            styleKey: 'right',
            value: 0,
          },
        ])
      } else if (item.value === 'bottomLeft') {
        onStyleChange([
          {
            styleKey: 'top',
            value: null,
          },
          {
            styleKey: 'left',
            value: 0,
          },
          {
            styleKey: 'bottom',
            value: 0,
          },
          {
            styleKey: 'right',
            value: null,
          },
        ])
      } else if (item.value === 'bottomRight') {
        onStyleChange([
          {
            styleKey: 'top',
            value: null,
          },
          {
            styleKey: 'left',
            value: null,
          },
          {
            styleKey: 'bottom',
            value: 0,
          },
          {
            styleKey: 'right',
            value: 0,
          },
        ])
      }
      return item
    })
  }

  return (
    <div>
      {styleData['position'] && styleData['position'] === 'absolute' && (
        <Row
          dataList={positionTemplete.dataList}
          onStyleChange={onPositionTempleteChange}
          styleKey={'positionTemplete'}
        />
      )}

      <div className="position-box-container">
        <div className="top-div">
          <BoxInput
            placeholder="auto"
            maxLength={4}
            value={removeUnit(styleData['top'])}
            onChange={(val) => onInputChange('top', val)}
            onKeyDown={(e) => onInputKeyDown(e.key, 'top')}
          />
        </div>
        <div className="right-div">
          <BoxInput
            placeholder="auto"
            maxLength={4}
            value={removeUnit(styleData['right'])}
            onChange={(val) => onInputChange('right', val)}
            onKeyDown={(e) => onInputKeyDown(e.key, 'right')}
          />
        </div>
        <div className="bottom-div">
          <BoxInput
            placeholder="auto"
            maxLength={4}
            value={removeUnit(styleData['bottom'])}
            onChange={(val) => onInputChange('bottom', val)}
            onKeyDown={(e) => onInputKeyDown(e.key, 'bottom')}
          />
        </div>
        <div className="left-div">
          <BoxInput
            placeholder="auto"
            maxLength={4}
            value={removeUnit(styleData['left'])}
            onChange={(val) => onInputChange('left', val)}
            onKeyDown={(e) => onInputKeyDown(e.key, 'left')}
          />
        </div>
      </div>
    </div>
  )
}
