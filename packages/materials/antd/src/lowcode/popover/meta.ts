import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (popover); see https://ant.design/components/popover-cn
const meta = {
  componentName: 'Popover',
  title: {
    type: 'i18n',
    'zh-CN': '气泡卡片',
    'en-US': 'Popover',
  },
  description: {
    type: 'i18n',
    'zh-CN': '点击/鼠标移入元素，弹出气泡式的卡片浮层。',
    'en-US':
      'The floating card pops up when clicking/mouse hovering over an element.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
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
            'en-US': 'Content of the card',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片内容',
            'en-US': 'Content of the card',
          },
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
            'en-US': 'Title of the card',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '卡片标题',
            'en-US': 'Title of the card',
          },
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
      title: {
        type: 'i18n',
        'zh-CN': '气泡卡片',
        'en-US': 'Popover',
      },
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
