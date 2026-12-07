import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (badge); see https://element.eleme.cn/#/zh-CN/component/badge
const meta = {
  componentName: 'ElBadge',
  title: {
    type: 'i18n',
    'zh-CN': '标记',
    'en-US': 'Badge',
  },
  description: {
    type: 'i18n',
    'zh-CN': '出现在按钮、图标旁的数字或状态标记。',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/badge',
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
            'en-US': 'display value',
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
              "最大值，超过最大值会显示 '{max}+'，要求 value 是 Number 类型",
            'en-US':
              "maximum value, shows '{max}+' when exceeded. Only works if value is a Number",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'isDot',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '小圆点',
            'en-US': 'isDot',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '小圆点',
            'en-US': 'if a little dot is displayed',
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
            'zh-CN': '隐藏 badge',
            'en-US': 'Hidden badge',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏 badge',
            'en-US': 'hidden badge',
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
            'zh-CN': '类型',
            'en-US': 'Button type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'button type',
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
        'zh-CN': '标记',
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
