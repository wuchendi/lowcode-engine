import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (card); see https://antdv.com/components/card-cn
const meta = {
  componentName: 'ACardGrid',
  title: {
    type: 'i18n',
    'zh-CN': '卡片 CardGrid',
    'en-US': 'Card CardGrid',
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
  docUrl: 'https://antdv.com/components/card-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'hoverable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '鼠标移过时可浮起',
            'en-US': 'Lift up when hovered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '鼠标移过时可浮起',
            'en-US': 'Lift up when hovered',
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
      nestingRule: {
        parentWhitelist: ['ACard'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '卡片 CardGrid',
        'en-US': 'Card CardGrid',
      },
      screenshot: './screenshots/card-grid.webp',
      schema: {
        componentName: 'ACardGrid',
        props: {
          style: {
            width: '50%',
          },
        },
        children: '内容',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
