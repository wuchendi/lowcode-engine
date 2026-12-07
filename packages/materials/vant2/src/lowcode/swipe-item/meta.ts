import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (swipe); see https://vant-ui.github.io/vant/v2/#/zh-CN/swipe
const meta = {
  componentName: 'VanSwipeItem',
  title: {
    type: 'i18n',
    'zh-CN': '轮播 SwipeItem',
    'en-US': 'Swipe SwipeItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '展示组件',
    'en-US': 'Display Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/swipe',
  devMode: 'proCode',
  configure: {
    props: [],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['VanSwipe'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '轮播 SwipeItem',
        'en-US': 'Swipe SwipeItem',
      },
      screenshot: './screenshots/swipe-item.webp',
      schema: {
        componentName: 'VanSwipeItem',
        children: [
          {
            componentName: 'div',
            props: {
              style: {
                height: '150px',
                background: '#99a9bf',
              },
            },
            children: '1',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
