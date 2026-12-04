import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (popover); see https://ant.design/components/popover-cn
const meta = {
  componentName: 'Popover',
  title: '气泡卡片',
  group: 'Ant Design 组件',
  category: '数据展示',
  docUrl: 'https://ant.design/components/popover-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片内容',
            'en-US': 'content',
          },
          tip: '卡片内容',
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
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '卡片标题',
            'en-US': 'title',
          },
          tip: '卡片标题',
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
      title: '气泡卡片',
      screenshot: './screenshots/popover.webp',
      schema: {
        componentName: 'Popover',
        props: {
          title: '提示',
        },
        children: [
          {
            componentName: 'Button',
            props: {},
            children: '气泡卡片',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
