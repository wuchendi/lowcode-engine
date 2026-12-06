import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (app); see https://antdv.com/components/app-cn
const meta = {
  componentName: 'AApp',
  title: {
    type: 'i18n',
    'zh-CN': '包裹组件',
    'en-US': 'App',
  },
  description: {
    type: 'i18n',
    'zh-CN': '新的包裹组件，提供重置样式和提供消费上下文的默认环境。',
    'en-US': 'Application wrapper for some global usages.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '其他',
    'en-US': 'Other',
  },
  docUrl: 'https://antdv.com/components/app-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'message',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'message',
            'en-US': 'Global config for Message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'App 内 Message 的全局配置',
            'en-US': 'Global config for Message',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'notification',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'notification',
            'en-US': 'Global config for Notification',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'App 内 Notification 的全局配置',
            'en-US': 'Global config for Notification',
          },
        },
        setter: 'JsonSetter',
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
        'zh-CN': '包裹组件',
        'en-US': 'App',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AApp',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
