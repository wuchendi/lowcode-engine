import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (badge); see https://vant-ui.github.io/vant/#/zh-CN/badge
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
    'en-US':
      'Display a small badge or a red dot to the top-right of its child.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/badge',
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
            'zh-CN': '徽标内容（dot 为 fasle 时生效）',
            'en-US': 'Badge content (Effective when dot is false)',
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
            'en-US': 'Max value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '最大值，超过最大值会显示 {max}+，仅当 content 为数字时有效',
            'en-US':
              'Max value, show {max}+ when exceed, only works when content is number',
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
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '徽标的偏移量',
            'en-US': 'Offset of badge dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '设置徽标的偏移量，数组的两项分别对应水平向右和垂直向下方向的偏移量，默认单位为 px',
            'en-US':
              'Offset of badge dot, the two items of the array correspond to the horizontal and vertical offsets',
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
        name: 'showZero',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showZero',
            'en-US': 'showZero',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "当 content 为数字 0 或字符串 '0' 时，是否展示徽标",
            'en-US': 'Whether to show badge when content is zero',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '徽标位置',
            'en-US': 'Badge position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '徽标位置，可选值为 top-left bottom-left bottom-right',
            'en-US':
              'Badge position, can be set to top-left bottom-left bottom-right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top-left',
                value: 'top-left',
              },
              {
                title: 'bottom-left',
                value: 'bottom-left',
              },
              {
                title: 'bottom-right',
                value: 'bottom-right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'top-right',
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
