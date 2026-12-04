import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (affix); see https://ant.design/components/affix-cn
const meta = {
  componentName: 'Affix',
  title: '固钉',
  group: 'Ant Design 组件',
  category: '其他',
  docUrl: 'https://ant.design/components/affix-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'offsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offsetBottom',
            'en-US': 'offsetBottom',
          },
          tip: '距离窗口底部达到指定偏移量后触发',
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'offsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offsetTop',
            'en-US': 'offsetTop',
          },
          tip: '距离窗口顶部达到指定偏移量后触发',
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
      },
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'target',
            'en-US': 'target',
          },
          tip: '设置 Affix 需要监听其滚动事件的元素，值为一个返回对应 DOM 元素的函数',
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: '固定状态改变时触发的回调函数',
          template:
            "onChange(...args) {\n  // 固定状态改变时触发的回调函数\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: '固钉',
      screenshot: './screenshots/affix.webp',
      schema: {
        componentName: 'Affix',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
