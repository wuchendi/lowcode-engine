import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (select); see https://1x.antdv.com/components/select-cn/
const meta = {
  componentName: 'ASelectOptGroup',
  title: {
    type: 'i18n',
    'zh-CN': '选择器 OptGroup',
    'en-US': 'Select OptGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://1x.antdv.com/components/select-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '组名',
            'en-US': 'Group label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '组名',
            'en-US': 'Group label',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
      nestingRule: {
        parentWhitelist: ['ASelect'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '选择器 OptGroup',
        'en-US': 'Select OptGroup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ASelectOptGroup',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
