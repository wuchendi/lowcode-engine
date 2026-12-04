import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (splitter); see https://ant.design/components/splitter-cn
const meta = {
  componentName: 'Splitter.Panel',
  title: '分隔面板 Panel',
  group: 'Ant Design 组件',
  category: '布局',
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
            'en-US': 'collapsible',
          },
          tip: '快速折叠',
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
          tip: "初始面板大小，支持数字 px 或者文字 '百分比%' 类型",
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
          tip: '折叠时（size 为 0）销毁面板内容，覆盖 Splitter 的 destroyOnHidden',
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
          tip: "最大阈值，支持数字 px 或者文字 '百分比%' 类型",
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
          tip: "最小阈值，支持数字 px 或者文字 '百分比%' 类型",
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
          tip: '是否开启拖拽伸缩',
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
          tip: "受控面板大小，支持数字 px 或者文字 '百分比%' 类型",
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
      title: '分隔面板 Panel',
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'Splitter.Panel',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
