import * as React from 'react'
import NumberInput from '../../components/number'
import Row from '../../components/row'
import Section from '../../components/section'
import type { onStyleChange, StyleData } from '../../utils/types'
import LayoutBox from './layoutBox'
import { intlLocal } from './locale'

interface layoutProps {
  styleData: StyleData
  onStyleChange: onStyleChange
  layoutPropsConfig?: any
  unit?: string
}

const layoutConfig = intlLocal()

const defaultLayoutPropsConfig = {
  // display options
  showDisPlayList: ['inline', 'flex', 'block', 'inline-block', 'none'],
  isShowPadding: true,
  isShowMargin: true,
  isShowWidthHeight: true,
}

export default (props: layoutProps) => {
  const { onStyleChange, styleData, layoutPropsConfig, unit } = props

  // Merge the config
  const propsConfig = { ...defaultLayoutPropsConfig, ...layoutPropsConfig }

  // Provided config
  const { showDisPlayList, isShowWidthHeight } = propsConfig
  // Static config
  const { display, flexDirection, justifyContent, alignItems, flexWrap } =
    layoutConfig

  const displayDataList = display.dataList.filter(
    (item) => showDisPlayList.indexOf(item.value) >= 0,
  )

  return (
    <Section title={layoutConfig.title} className="layout-style-container">
      <Row
        title={display.title}
        dataList={displayDataList}
        styleKey="display"
        {...props}
      />

      {styleData['display'] === 'flex' && (
        <>
          <Row
            title={flexDirection.title}
            dataList={flexDirection.dataList}
            styleKey="flexDirection"
            {...props}
          />
          <Row
            title={justifyContent.title}
            dataList={justifyContent.dataList}
            styleKey="justifyContent"
            {...props}
          />
          <Row
            title={alignItems.title}
            dataList={alignItems.dataList}
            styleKey="alignItems"
            {...props}
          />
          <Row
            title={flexWrap.title}
            dataList={flexWrap.dataList}
            styleKey="flexWrap"
            {...props}
          />
        </>
      )}

      <LayoutBox
        styleData={styleData}
        onStyleChange={onStyleChange}
        layoutPropsConfig={propsConfig}
        unit={unit}
      />

      {isShowWidthHeight && (
        <>
          <Row title={layoutConfig.width} styleKey="width" {...props}>
            <NumberInput
              min={0}
              styleKey="width"
              {...props}
              unit={['px', '%']}
              useComputedStyle={true}
            />
          </Row>
          <Row title={layoutConfig.height} styleKey="height" {...props}>
            <NumberInput
              min={0}
              styleKey="height"
              {...props}
              unit={['px', '%']}
              useComputedStyle={true}
            />
          </Row>
        </>
      )}
    </Section>
  )
}
