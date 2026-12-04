import type { IPublicModelSettingField } from '@cdlab996/lowcode-types'
import * as React from 'react'
import CssCode from './components/css-code'
import Background from './pro/background'
import Border from './pro/border'
import Font from './pro/font'
import Layout from './pro/layout'
import Position from './pro/position'
import type { StyleChange, StyleData } from './utils/types'
import './index.css'

interface StyleSetterProps {
  value?: StyleData
  field: IPublicModelSettingField
  onChange: (val: StyleData) => void
  isShowCssCode: boolean
  showModuleList: string[]
}

export default class StyleSetterV2 extends React.PureComponent<StyleSetterProps> {
  static defaultProps = {
    // Default unit
    unit: 'px',
    // Default size scaling
    placeholderScale: 1,
    // Visible sections
    showModuleList: ['background', 'border', 'font', 'layout', 'position'],
    // Whether to show the CSS source editor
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
  }

  state: { styleData: StyleData } = { styleData: {} }

  componentDidMount() {
    const { value } = this.props
    if (value) {
      this.setState({
        styleData: value,
      })
    }
  }

  /**
   * Style change
   * @param styleKey
   * @param value
   */
  onStyleChange = (styleDataList: StyleChange[]) => {
    const { onChange } = this.props
    const styleData: StyleData = { ...this.state.styleData }
    for (const item of styleDataList) {
      if (item.value == undefined) {
        delete styleData[item.styleKey]
      } else {
        styleData[item.styleKey] = item.value
      }
    }

    this.setState({
      styleData,
    })

    onChange?.(styleData)
  }

  onStyleDataChange = (styleData: StyleData) => {
    this.setState({
      styleData,
    })
    const { onChange } = this.props

    onChange && onChange(styleData)
  }

  render() {
    const { isShowCssCode, showModuleList } = this.props
    const { styleData } = this.state

    return (
      <div className="lowcode-setter-style-v2">
        {isShowCssCode && (
          <div className="top-bar">
            <CssCode
              styleData={styleData}
              onStyleDataChange={this.onStyleDataChange}
            />
          </div>
        )}

        {showModuleList.filter((item) => item == 'layout').length > 0 && (
          <Layout
            onStyleChange={this.onStyleChange}
            styleData={styleData}
            {...this.props}
          />
        )}

        {showModuleList.filter((item) => item == 'font').length > 0 && (
          <Font
            onStyleChange={this.onStyleChange}
            styleData={styleData}
            {...this.props}
          />
        )}

        {showModuleList.filter((item) => item == 'background').length > 0 && (
          <Background
            onStyleChange={this.onStyleChange}
            styleData={styleData}
            {...this.props}
          />
        )}

        {showModuleList.filter((item) => item == 'position').length > 0 && (
          <Position
            onStyleChange={this.onStyleChange}
            styleData={styleData}
            {...this.props}
          />
        )}

        {showModuleList.filter((item) => item == 'border').length > 0 && (
          <Border
            onStyleChange={this.onStyleChange}
            styleData={styleData}
            {...this.props}
          />
        )}
      </div>
    )
  }
}
