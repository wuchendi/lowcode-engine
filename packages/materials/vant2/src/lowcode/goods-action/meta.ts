import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (goods-action); see https://vant-ui.github.io/vant/v2/#/zh-CN/goods-action
const meta = {
  componentName: 'VanGoodsAction',
  title: {
    type: 'i18n',
    'zh-CN': '商品导航',
    'en-US': 'GoodsAction',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '业务组件',
    'en-US': 'Business Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/goods-action',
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
        'zh-CN': '商品导航',
        'en-US': 'GoodsAction',
      },
      screenshot: './screenshots/goods-action.webp',
      schema: {
        componentName: 'VanGoodsAction',
        children: [
          {
            componentName: 'VanGoodsActionIcon',
            props: {
              icon: 'chat-o',
              text: '客服',
            },
          },
          {
            componentName: 'VanGoodsActionButton',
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
