import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (float-button); see https://ant.design/components/float-button-cn
const meta = {
  componentName: 'FloatButton.BackTop',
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
    'zh-CN': '通用',
    'en-US': 'General',
  },
  docUrl: 'https://ant.design/components/float-button-cn',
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
            'zh-CN':
              '回到顶部所需时间（ms）；开启“减弱动态效果”（prefers-reduced-motion: reduce）时不生效',
            'en-US':
              'Time to return to top (ms). This property is ignored when enables reduced motion (prefers-reduced-motion: reduce)',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 450,
      },
      {
        name: 'showProgress',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showProgress',
            'en-US': 'showProgress',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在 BackTop 按钮边缘展示当前滚动进度环',
            'en-US':
              'Show the current scroll progress ring around the BackTop button edge',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
              'A callback function, which can be executed when you click the button',
          },
          template:
            "onClick(...args) {\n  // A callback function, which can be executed when you click the button\n  console.log('onClick', ...args)\n}",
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
        'zh-CN': '悬浮按钮 BackTop',
        'en-US': 'FloatButton BackTop',
      },
      screenshot: './screenshots/float-button-back-top.webp',
      schema: {
        componentName: 'FloatButton.BackTop',
        props: {
          visibilityHeight: 0,
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
