import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (divider); see https://1x.antdv.com/components/divider-cn/
const meta = {
  componentName: 'ADivider',
  title: {
    type: 'i18n',
    'zh-CN': '分割线',
    'en-US': 'Divider',
  },
  description: {
    type: 'i18n',
    'zh-CN': '区隔内容的分割线。',
    'en-US': 'A divider line separates different content.',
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
  docUrl: 'https://1x.antdv.com/components/divider-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'dashed',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否虚线',
            'en-US': 'Whether line is dashed',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否虚线',
            'en-US': 'whether line is dashed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分割线标题的位置',
            'en-US': 'orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分割线标题的位置',
            'en-US': 'position of title inside divider',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'center',
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '水平还是垂直类型',
            'en-US': 'Direction type of divider',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '水平还是垂直类型',
            'en-US': 'direction type of divider',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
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
        componentName: 'ADivider',
        props: {},
        children: '分割线',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
