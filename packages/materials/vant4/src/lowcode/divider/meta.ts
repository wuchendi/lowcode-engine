import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (divider); see https://vant-ui.github.io/vant/#/zh-CN/divider
const meta = {
  componentName: 'VanDivider',
  title: {
    type: 'i18n',
    'zh-CN': '分割线',
    'en-US': 'Divider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于将内容分隔为多个区域。',
    'en-US': 'Separate content into multiple areas.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/divider',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'dashed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用虚线',
            'en-US': 'dashed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用虚线',
            'en-US': 'Whether to use dashed border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hairline',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用 0.5px 线',
            'en-US': 'Whether to use hairline',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用 0.5px 线',
            'en-US': 'Whether to use hairline',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'contentPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内容位置',
            'en-US': 'Content position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内容位置，可选值为 left right',
            'en-US': 'Content position, can be set to left right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'center',
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用垂直',
            'en-US': 'Whether to use vertical',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用垂直',
            'en-US': 'Whether to use vertical',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分割线',
        'en-US': 'Divider',
      },
      screenshot: './screenshots/divider.webp',
      schema: {
        componentName: 'VanDivider',
        props: {},
        children: '分割线',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
