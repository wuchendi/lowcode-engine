import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (action-bar); see https://vant-ui.github.io/vant/#/zh-CN/action-bar
const meta = {
  componentName: 'VanActionBar',
  title: {
    type: 'i18n',
    'zh-CN': '动作栏',
    'en-US': 'ActionBar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于为页面相关操作提供便捷交互。',
    'en-US':
      'Used to provide convenient interaction for page-related operations.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/action-bar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'safeAreaInsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'safeAreaInsetBottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'Whether to enable bottom safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在标签位置生成一个等高的占位元素',
            'en-US': 'Whether to generate a placeholder element',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        'zh-CN': '动作栏',
        'en-US': 'ActionBar',
      },
      screenshot: './screenshots/action-bar.webp',
      schema: {
        componentName: 'VanActionBar',
        children: [
          {
            componentName: 'VanActionBarIcon',
            props: {
              icon: 'chat-o',
              text: '客服',
            },
          },
          {
            componentName: 'VanActionBarButton',
            props: {
              type: 'danger',
              text: '立即购买',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
