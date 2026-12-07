import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (alert); see https://ant.design/components/alert-cn
const meta = {
  componentName: 'Alert',
  title: {
    type: 'i18n',
    'zh-CN': '警告提示',
    'en-US': 'Alert',
  },
  description: {
    type: 'i18n',
    'zh-CN': '警告提示，展现需要关注的信息。',
    'en-US': 'Display warning messages that require attention.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://ant.design/components/alert-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'action',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义操作项',
            'en-US': 'The action of Alert',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义操作项',
            'en-US': 'The action of Alert',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'banner',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否用作顶部公告',
            'en-US': 'banner',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否用作顶部公告',
            'en-US': 'Whether to show as banner',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '警告提示样式变体',
            'en-US': 'Variant of Alert style',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '警告提示样式变体',
            'en-US': 'Variant of Alert style',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'filled',
                value: 'filled',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
      {
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可关闭配置',
            'en-US': 'The config of closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可关闭配置',
            'en-US': 'The config of closable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'description',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '警告提示的辅助性文字介绍',
            'en-US': 'Additional content of Alert',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '警告提示的辅助性文字介绍',
            'en-US': 'Additional content of Alert',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义图标',
            'en-US': 'Custom icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义图标，showIcon 为 true 时有效',
            'en-US': 'Custom icon, effective when showIcon is true',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示辅助图标',
            'en-US': 'Whether to show icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示辅助图标',
            'en-US': 'Whether to show icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '警告提示内容',
            'en-US': 'Content of Alert',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '警告提示内容',
            'en-US': 'Content of Alert',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定警告提示的样式',
            'en-US': 'Type of Alert styles',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定警告提示的样式，有四种选择 success、info、warning、error',
            'en-US':
              'Type of Alert styles, options: success, info, warning, error',
          },
        },
        setter: 'StringSetter',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '警告提示',
        'en-US': 'Alert',
      },
      screenshot: './screenshots/alert.webp',
      schema: {
        componentName: 'Alert',
        props: {
          title: '提示信息',
          type: 'info',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
