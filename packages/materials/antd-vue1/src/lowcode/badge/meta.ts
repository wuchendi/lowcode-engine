import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (badge); see https://1x.antdv.com/components/badge-cn/
const meta = {
  componentName: 'ABadge',
  title: {
    type: 'i18n',
    'zh-CN': '徽标数',
    'en-US': 'Badge',
  },
  description: {
    type: 'i18n',
    'zh-CN': '图标右上角的圆形徽标数字。',
    'en-US': 'Small numerical value or status descriptor for UI elements.',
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
  docUrl: 'https://1x.antdv.com/components/badge-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义小圆点的颜色',
            'en-US': 'Customize Badge dot color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义小圆点的颜色',
            'en-US': 'Customize Badge dot color',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'count',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示的数字',
            'en-US': 'count',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '展示的数字，大于 overflowCount 时显示为 ${overflowCount}+，为 0 时隐藏',
            'en-US': 'Number to show in badge',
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
        name: 'dot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不展示数字',
            'en-US': 'dot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不展示数字，只有一个小红点',
            'en-US': 'Whether to display a red dot instead of count',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '状态点的位置偏移',
            'en-US': 'offset',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置状态点的位置偏移，格式为 [x, y]',
            'en-US': 'set offset of the badge dot, like [x, y]',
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
        name: 'overflowCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示封顶的数字值',
            'en-US': 'Max count to show',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示封顶的数字值',
            'en-US': 'Max count to show',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 99,
      },
      {
        name: 'showZero',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当数值为 0 时',
            'en-US': 'showZero',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当数值为 0 时，是否展示 Badge',
            'en-US': 'Whether to show badge when count is zero',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Badge 为状态点',
            'en-US': 'status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 Badge 为状态点',
            'en-US': 'Set Badge as a status dot',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'success',
                  value: 'success',
                },
                {
                  title: 'processing, ',
                  value: 'processing, ',
                },
                {
                  title: ', ',
                  value: ', ',
                },
              ],
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'text',
            'en-US': 'If status is set',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在设置了 status 的前提下有效，设置状态点的文本',
            'en-US':
              'If status is set, text sets the display text of the status dot',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'numberStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '状态点的样式',
            'en-US': 'numberStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置状态点的样式',
            'en-US': 'sets the display style of the status dot',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '鼠标放在状态点上时显示的文字',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置鼠标放在状态点上时显示的文字',
            'en-US': 'Text to show when hovering over the badge',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'count',
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '徽标数',
        'en-US': 'Badge',
      },
      screenshot: './screenshots/badge.webp',
      schema: {
        componentName: 'ABadge',
        props: {
          count: 5,
        },
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '消息',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
