import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (back-top); see https://1x.antdv.com/components/back-top-cn/
const meta = {
  componentName: 'ABackTop',
  title: {
    type: 'i18n',
    'zh-CN': '回到顶部',
    'en-US': 'BackTop',
  },
  description: {
    type: 'i18n',
    'zh-CN': '返回页面顶部的操作按钮。',
    'en-US': 'BackTop makes it easy to go back to the top of the page.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Others',
  },
  docUrl: 'https://1x.antdv.com/components/back-top-cn/',
  devMode: 'proCode',
  configure: {
    props: [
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
            'zh-CN':
              '设置需要监听其滚动事件的元素，值为一个返回对应 DOM 元素的函数',
            'en-US': 'specifies the scrollable area dom node',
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
              'the BackTop button will not show until the scroll height reaches this value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 400,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击按钮的回调函数',
            'en-US':
              'a callback function, which can be executed when you click the button',
          },
          template:
            "onClick(extParams) {\n  // a callback function, which can be executed when you click the button\n  console.log('onClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '回到顶部',
        'en-US': 'BackTop',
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
