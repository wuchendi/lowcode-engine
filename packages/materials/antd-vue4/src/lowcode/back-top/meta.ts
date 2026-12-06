import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (float-button); see https://antdv.com/components/float-button-cn
const meta = {
  componentName: 'ABackTop',
  title: {
    type: 'i18n',
    'zh-CN': '悬浮按钮 BackTop',
    'en-US': 'FloatButton BackTop',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://antdv.com/components/float-button-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'duration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '回到顶部所需时间',
            'en-US': 'duration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '回到顶部所需时间（ms）',
            'en-US': 'Time to return to top（ms）',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 450,
      },
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要监听其滚动事件的元素',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置需要监听其滚动事件的元素',
            'en-US': 'Specifies the scrollable area dom node',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'visibilityHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'visibilityHeight',
            'en-US': 'visibilityHeight',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '滚动高度达到此参数值才出现 BackTop',
            'en-US':
              'The BackTop button will not show until the scroll height reaches this value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 400,
      },
      {
        name: 'onClick',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '点击按钮的回调函数',
            'en-US': 'onClick',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '点击按钮的回调函数',
            'en-US': 'onClick',
          },
        },
        setter: 'FunctionSetter',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '悬浮按钮 BackTop',
        'en-US': 'FloatButton BackTop',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ABackTop',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
