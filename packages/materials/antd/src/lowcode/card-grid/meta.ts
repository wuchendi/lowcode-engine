import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (card); see https://ant.design/components/card-cn
const meta = {
  componentName: 'Card.Grid',
  title: '卡片 Grid',
  group: 'Ant Design 组件',
  category: '数据展示',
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
          tip: '鼠标移过时可浮起',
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
      title: '卡片 Grid',
      screenshot: './screenshots/card-grid.webp',
      schema: {
        componentName: 'Card.Grid',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
