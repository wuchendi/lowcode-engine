import { defineSetter } from '@cdlab996/lowcode-engine'
import type { SetterProps } from '@cdlab996/lowcode-types'
import * as React from 'react'
import CssCode from './components/css-code'
import Background from './pro/background'
import Border from './pro/border'
import Font from './pro/font'
import Layout from './pro/layout'
import Position from './pro/position'
import type { StyleChange, StyleData } from './utils/types'
import './index.css'

interface StyleSetterProps extends SetterProps<StyleData> {
  /** Whether to show the CSS source editor */
  isShowCssCode?: boolean
  /** The sections shown */
  showModuleList?: string[]
  /** Added to numbers without a unit */
  unit?: string
  placeholderScale?: number
  layoutPropsConfig?: {
    showDisPlayList?: string[]
    isShowPadding?: boolean
    isShowMargin?: boolean
    isShowWidthHeight?: boolean
  }
  fontPropsConfig?: { fontFamilyList?: { value: string; label: string }[] }
  positionPropsConfig?: { isShowFloat?: boolean; isShowClear?: boolean }
}

function StyleSetter(props: StyleSetterProps) {
  const { field, value: styleData = {}, mixed, onChange } = props
  const { isShowCssCode, showModuleList = [] } = props

  const onStyleChange = (changes: StyleChange[]) => {
    const next: StyleData = { ...styleData }
    for (const { styleKey, value } of changes) {
      // What else the nodes have differs: it stays
      if (mixed) {
        if (value == undefined) field.clearPropValue(styleKey)
        else field.setPropValue(styleKey, value)
      } else if (value == undefined) {
        delete next[styleKey]
      } else {
        next[styleKey] = value
      }
    }
    if (!mixed) onChange(Object.keys(next).length ? next : undefined)
  }

  return (
    <div className="lowcode-setter-style-v2">
      {isShowCssCode && (
        <div className="top-bar">
          <CssCode styleData={styleData} onStyleDataChange={onChange} />
        </div>
      )}

      {showModuleList.includes('layout') && (
        <Layout
          onStyleChange={onStyleChange}
          styleData={styleData}
          {...props}
        />
      )}

      {showModuleList.includes('font') && (
        <Font onStyleChange={onStyleChange} styleData={styleData} {...props} />
      )}

      {showModuleList.includes('background') && (
        <Background
          onStyleChange={onStyleChange}
          styleData={styleData}
          {...props}
        />
      )}

      {showModuleList.includes('position') && (
        <Position
          onStyleChange={onStyleChange}
          styleData={styleData}
          {...props}
        />
      )}

      {showModuleList.includes('border') && (
        <Border
          onStyleChange={onStyleChange}
          styleData={styleData}
          {...props}
        />
      )}
    </div>
  )
}

export default defineSetter({
  name: 'StyleSetter',
  component: StyleSetter,
  defaultProps: {
    // Default unit
    unit: 'px',
    // Default size scaling
    placeholderScale: 1,
    showModuleList: ['background', 'border', 'font', 'layout', 'position'],
    isShowCssCode: true,
    // layout panel config
    layoutPropsConfig: {
      // display options
      showDisPlayList: ['inline', 'flex', 'block', 'inline-block', 'none'],
      isShowPadding: true,
      isShowMargin: true,
      isShowWidthHeight: true,
    },

    fontPropsConfig: {
      // fontFamily options
      fontFamilyList: [
        { value: 'Helvetica', label: 'Helvetica' },
        { value: 'Arial', label: 'Arial' },
        { value: 'serif', label: 'serif' },
      ],
    },

    // position panel config
    positionPropsConfig: {
      isShowFloat: true,
      isShowClear: true,
    },
  },
})
