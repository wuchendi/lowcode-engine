import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (badge); see https://vant-ui.github.io/vant/v2/#/zh-CN/badge
const meta = {
  componentName: 'VanBadge',
  title: {
    type: 'i18n',
    'zh-CN': '徽标',
    'en-US': 'Badge',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在右上角展示徽标数字或小红点。',
    'en-US': 'Badge',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/badge',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '徽标内容',
            'en-US': 'Badge content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '徽标内容',
            'en-US': 'Badge content',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '徽标背景颜色',
            'en-US': 'Background color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '徽标背景颜色',
            'en-US': 'Background color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ee0a24',
      },
      {
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示为小红点',
            'en-US': 'Whether to show dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示为小红点',
            'en-US': 'Whether to show dot',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '最大值，超过最大值会显示 {max}+，仅当 content 为数字时有效',
            'en-US':
              'Max value，show {max}+ when exceed，only works when content is number',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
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
        'zh-CN': '徽标',
        'en-US': 'Badge',
      },
      screenshot: './screenshots/badge.webp',
      schema: {
        componentName: 'VanBadge',
        props: {
          content: '5',
        },
        children: [
          {
            componentName: 'VanButton',
            props: {
              text: '消息',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
