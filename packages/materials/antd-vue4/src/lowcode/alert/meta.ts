import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (alert); see https://antdv.com/components/alert-cn
const meta = {
  componentName: 'AAlert',
  title: {
    type: 'i18n',
    'zh-CN': '警告提示',
    'en-US': 'Alert',
  },
  description: {
    type: 'i18n',
    'zh-CN': '警告提示，展现需要关注的信息。',
    'en-US': 'Alert component for feedback.',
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
  docUrl: 'https://antdv.com/components/alert-cn',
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
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'afterClose',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '关闭动画结束后触发的回调函数',
            'en-US': 'afterClose',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '关闭动画结束后触发的回调函数',
            'en-US': 'Called when close animation is finished',
          },
        },
        setter: 'FunctionSetter',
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
        name: 'closable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认不显示关闭按钮',
            'en-US': 'closable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认不显示关闭按钮',
            'en-US': 'Whether Alert can be closed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'closeIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭 Icon',
            'en-US': 'Custom close icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭 Icon',
            'en-US': 'Custom close icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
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
        ],
        supportVariable: true,
      },
      {
        name: 'closeText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Close text to show',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义关闭按钮',
            'en-US': 'Close text to show',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        setter: 'StringSetter',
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
              component: 'AIcon',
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
        ],
        supportVariable: true,
      },
      {
        name: 'message',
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
        setter: 'StringSetter',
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
      events: [
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭时触发的回调函数',
            'en-US': 'Callback when Alert is closed',
          },
          template:
            "onClose(extParams) {\n  // Callback when Alert is closed\n  console.log('onClose', extParams)\n}",
        },
      ],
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
        componentName: 'AAlert',
        props: {
          message: '提示信息',
          type: 'info',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
