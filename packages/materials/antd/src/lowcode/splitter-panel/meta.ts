import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (splitter); see https://ant.design/components/splitter-cn
const meta = {
  componentName: 'Splitter.Panel',
  title: {
    type: 'i18n',
    'zh-CN': '分隔面板 Panel',
    'en-US': 'Splitter Panel',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '布局',
    'en-US': 'Layout',
  },
  docUrl: 'https://ant.design/components/splitter-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'collapsible',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '快速折叠',
            'en-US': 'Quick folding',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '快速折叠',
            'en-US': 'Quick folding',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始面板大小',
            'en-US': 'defaultSize',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "初始面板大小，支持数字 px 或者文字 '百分比%' 类型",
            'en-US':
              "Initial panel size support number for px or 'percent%' usage",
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
        name: 'destroyOnHidden',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '折叠时',
            'en-US': 'destroyOnHidden',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '折叠时（size 为 0）销毁面板内容，覆盖 Splitter 的 destroyOnHidden',
            'en-US':
              "Destroy panel content when collapsed (size is 0). Overrides Splitter's destroyOnHidden",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大阈值',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "最大阈值，支持数字 px 或者文字 '百分比%' 类型",
            'en-US':
              "Maximum threshold support number for px or 'percent%' usage",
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
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最小阈值',
            'en-US': 'min',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "最小阈值，支持数字 px 或者文字 '百分比%' 类型",
            'en-US':
              "Minimum threshold support number for px or 'percent%' usage",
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
        name: 'resizable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启拖拽伸缩',
            'en-US': 'resizable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启拖拽伸缩',
            'en-US': 'Whether to enable drag and drop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '受控面板大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "受控面板大小，支持数字 px 或者文字 '百分比%' 类型",
            'en-US':
              "Controlled panel size support number for px or 'percent%' usage",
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
      nestingRule: {
        parentWhitelist: ['Splitter'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分隔面板 Panel',
        'en-US': 'Splitter Panel',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Splitter.Panel',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
