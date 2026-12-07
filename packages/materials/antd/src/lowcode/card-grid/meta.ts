import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (card); see https://ant.design/components/card-cn
const meta = {
  componentName: 'Card.Grid',
  title: {
    type: 'i18n',
    'zh-CN': '卡片 Grid',
    'en-US': 'Card Grid',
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
  docUrl: 'https://ant.design/components/card-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'hoverable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '鼠标移过时可浮起',
            'en-US': 'hoverable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '鼠标移过时可浮起',
            'en-US': 'Lift up when hovering card',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
        'zh-CN': '卡片 Grid',
        'en-US': 'Card Grid',
      },
      screenshot: './screenshots/card-grid.webp',
      schema: {
        componentName: 'Card.Grid',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
