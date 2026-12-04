import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (alert); see https://ant.design/components/alert-cn
const meta = {
  componentName: 'Alert',
  title: '警告提示',
  group: 'Ant Design 组件',
  category: '反馈',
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
            'en-US': 'action',
          },
          tip: '自定义操作项',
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
          tip: '是否用作顶部公告',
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
            'en-US': 'variant',
          },
          tip: '警告提示样式变体',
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
            'en-US': 'closable',
          },
          tip: '可关闭配置',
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
            'en-US': 'description',
          },
          tip: '警告提示的辅助性文字介绍',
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
            'en-US': 'icon',
          },
          tip: '自定义图标，showIcon 为 true 时有效',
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
        name: 'showIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示辅助图标',
            'en-US': 'showIcon',
          },
          tip: '是否显示辅助图标',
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
            'en-US': 'title',
          },
          tip: '警告提示内容',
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
            'en-US': 'type',
          },
          tip: '指定警告提示的样式，有四种选择 success、info、warning、error',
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
      title: '警告提示',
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
