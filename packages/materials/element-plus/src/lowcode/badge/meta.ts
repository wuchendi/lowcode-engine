import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (badge); see https://element-plus.org/zh-CN/component/badge.html
const meta = {
  componentName: 'ElBadge',
  title: {
    type: 'i18n',
    'zh-CN': '徽章',
    'en-US': 'Badge',
  },
  description: {
    type: 'i18n',
    'zh-CN': '按钮和图标上的数字或状态标记。',
    'en-US': 'A number or status mark on buttons and icons.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/badge.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示值',
            'en-US': 'Display value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示值',
            'en-US': 'display value.',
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
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大值',
            'en-US': 'Maximum value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '最大值，超过最大值会显示 {max}+。只有当 value 是数字类型时起作用。',
            'en-US':
              'maximum value, shows {max}+ when exceeded. Only works if value is a number.',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 99,
      },
      {
        name: 'isDot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示小圆点',
            'en-US': 'isDot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示小圆点。',
            'en-US': 'if a little dot is displayed.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否隐藏 Badge',
            'en-US': 'Hidden badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏 Badge。',
            'en-US': 'hidden badge.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'badge 类型',
            'en-US': 'Badge type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'badge 类型。',
            'en-US': 'badge type.',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'danger',
                value: 'danger',
              },
              {
                title: 'info',
                value: 'info',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'danger',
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
            'zh-CN': 'Whether to show badge when value is zero.',
            'en-US': 'Whether to show badge when value is zero.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'color',
            'en-US': 'color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'background color of the dot',
            'en-US': 'background color of the dot',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
      },
      {
        name: 'offset',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'offset',
            'en-US': 'Offset of badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'offset of badge',
            'en-US': 'offset of badge',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'badgeStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'badgeStyle',
            'en-US': 'Custom style of badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom style of badge',
            'en-US': 'custom style of badge',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'badgeClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'badgeClass',
            'en-US': 'Custom class of badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'custom class of badge',
            'en-US': 'custom class of badge',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'content',
            'en-US': 'Customize badge content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'customize badge content',
            'en-US': 'customize badge content',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        'zh-CN': '徽章',
        'en-US': 'Badge',
      },
      screenshot: './screenshots/badge.webp',
      schema: {
        componentName: 'ElBadge',
        props: {
          value: 5,
        },
        children: [
          {
            componentName: 'ElButton',
            props: {},
            children: '消息',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
