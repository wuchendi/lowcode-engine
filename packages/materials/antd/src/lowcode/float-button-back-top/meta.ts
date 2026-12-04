import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (float-button); see https://ant.design/components/float-button-cn
const meta = {
  componentName: 'FloatButton.BackTop',
  title: '悬浮按钮 BackTop',
  group: 'Ant Design 组件',
  category: '通用',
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
          tip: '回到顶部所需时间（ms）；开启“减弱动态效果”（prefers-reduced-motion: reduce）时不生效',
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
          tip: '在 BackTop 按钮边缘展示当前滚动进度环',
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
          tip: '设置需要监听其滚动事件的元素',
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
          tip: '滚动高度达到此参数值才出现 BackTop',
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
          description: '点击按钮的回调函数',
          template:
            "onClick(...args) {\n  // 点击按钮的回调函数\n  console.log('onClick', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: '悬浮按钮 BackTop',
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
