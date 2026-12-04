import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (tooltip); see https://ant.design/components/tooltip-cn
const meta = {
  componentName: 'Tooltip',
  title: '文字提示',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/tooltip-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示文字',
            'en-US': 'title',
          },
          tip: '提示文字',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '背景颜色',
            'en-US': 'color',
          },
          tip: '设置背景颜色，使用该属性后内部文字颜色将自适应',
        },
        setter: 'ColorSetter',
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
    },
  },
  snippets: [
    {
      title: '文字提示',
      screenshot: './screenshots/tooltip.webp',
      schema: {
        componentName: 'Tooltip',
        props: {
          title: '提示',
        },
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '文字提示',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
