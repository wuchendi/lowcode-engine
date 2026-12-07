import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (panel); see https://vant-ui.github.io/vant/v2/#/zh-CN/panel
const meta = {
  componentName: 'VanPanel',
  title: {
    type: 'i18n',
    'zh-CN': '面板',
    'en-US': 'Panel',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '废弃',
    'en-US': 'Deprecated',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/panel',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'desc',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述',
            'en-US': 'Description',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述',
            'en-US': 'Description',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '状态',
            'en-US': 'Status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '状态',
            'en-US': 'Status',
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
            'zh-CN': '标题左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题左侧图标名称或图片链接',
            'en-US': 'Left Icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'header',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 header',
            'en-US': 'Custom header',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 header',
            'en-US': 'Custom header',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 footer',
            'en-US': 'Custom footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 footer',
            'en-US': 'Custom footer',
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '面板',
        'en-US': 'Panel',
      },
      screenshot: './screenshots/panel.webp',
      schema: {
        componentName: 'VanPanel',
        props: {},
        children: '面板',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
