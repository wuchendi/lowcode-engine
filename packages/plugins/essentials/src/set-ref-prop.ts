import type {
  IPublicTypeFieldConfig as FieldConfig,
  IPublicModelPluginContext,
  IPublicTypeTransformedComponentMetadata as TransformedComponentMetadata,
} from '@cdlab996/lowcode-types'
import { intl } from './locale'

function addonCombine(metadata: TransformedComponentMetadata) {
  const { componentName, configure = {} } = metadata

  const isRoot: boolean =
    componentName === 'Page' || componentName === 'Component'

  if (isRoot) {
    return metadata
  }

  let advancedGroup: FieldConfig | undefined

  const refItem: FieldConfig = {
    title: {
      label: 'refId',
      tip: intl('refIdTip'),
      icon: '',
    },
    name: 'ref',
    setter: {
      componentName: 'StringSetter',
    },
    extraProps: {
      display: 'block',
      supportVariable: false,
    },
  }

  if (!configure.combined) {
    configure.combined = []
  }

  advancedGroup = configure.combined?.filter((d) => d.name === '#advanced')[0]

  if (!advancedGroup) {
    advancedGroup = {
      name: '#advanced',
      title: { type: 'i18n', 'zh-CN': '高级', 'en-US': 'Advanced' },
      items: [refItem],
    }

    configure.combined.push(advancedGroup)
  }

  if (!advancedGroup.items) {
    advancedGroup.items = [refItem]
  }

  const advanceItems: FieldConfig[] = advancedGroup.items || []

  if (
    !advanceItems ||
    !advanceItems.length ||
    !advanceItems?.filter((d) => d.name === 'ref').length
  ) {
    advanceItems.push(refItem)
  }

  return {
    ...metadata,
    configure,
  }
}

const SetRefPropPlugin = ({ material }: IPublicModelPluginContext) => {
  return {
    init() {
      material.registerMetadataTransducer(
        addonCombine,
        110,
        'register-ref-prop',
      )
    },
  }
}

SetRefPropPlugin.pluginName = 'SetRefPropPlugin'
export default SetRefPropPlugin
