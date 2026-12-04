import { common, material } from '@cdlab996/lowcode-engine'
import type {
  IPublicTypeFieldConfig,
  IPublicTypeTransformedComponentMetadata,
} from '@cdlab996/lowcode-types'
import React from 'react'

const { intl } = common.utils.createIntl({
  'zh-CN': { Documentation: '使用文档' },
  'en-US': { Documentation: 'Documentation' },
})

function addonCombine(metadata: IPublicTypeTransformedComponentMetadata) {
  const { componentName, configure = {} } = metadata

  const docUrl = metadata.docUrl || ''

  const isRoot: boolean =
    componentName === 'Page' || componentName === 'Component'

  if (isRoot) {
    return metadata
  }

  let propsGroup: IPublicTypeFieldConfig | undefined

  const docItem: IPublicTypeFieldConfig = {
    title: { type: 'i18n', 'zh-CN': '文档', 'en-US': 'Docs' },
    name: 'docUrl',
    setter: () => {
      return (
        <div>
          <a href={docUrl} target="_blank" rel="noreferrer">
            {intl('Documentation')}
          </a>
        </div>
      )
    },
    condition() {
      return !!docUrl
    },
    supportVariable: false,
    extraProps: {
      // display: 'block',
      // supportVariable: true,
    },
  }

  if (!configure.combined) {
    configure.combined = []
  }

  propsGroup = configure.combined?.filter((d) => d.name === '#props')[0]

  if (!propsGroup) {
    propsGroup = {
      name: '#props',
      title: { type: 'i18n', 'zh-CN': '属性', 'en-US': 'Props' },
      items: [docItem],
    }

    configure.combined.push(propsGroup)
  }

  if (!propsGroup.items) {
    propsGroup.items = [docItem]
  }

  const propsItems: IPublicTypeFieldConfig[] = propsGroup.items || []

  if (
    !propsItems ||
    !propsItems.length ||
    !propsItems?.filter((d) => d.name === 'docUrl').length
  ) {
    propsItems.unshift(docItem)
  }

  return {
    ...metadata,
    configure,
  }
}

// Standalone plugin that registers addonCombine as a metadata transducer (priority 110),
// adding the docUrl field to the props group of every non-root component.
const registerDocProp = () => {
  return {
    init() {
      material.registerMetadataTransducer(
        addonCombine,
        110,
        'register-doc-prop',
      )
    },
  }
}

registerDocProp.pluginName = 'register-doc-prop'

export default registerDocProp
