import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (space); see https://1x.antdv.com/components/space-cn/
const meta = {
  componentName: 'ASpace',
  title: {
    type: 'i18n',
    'zh-CN': '间距',
    'en-US': 'Space',
  },
  description: {
    type: 'i18n',
    'zh-CN': '设置组件之间的间距。',
    'en-US': 'Set components spacing.',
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
  docUrl: 'https://1x.antdv.com/components/space-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Align items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '对齐方式',
            'en-US': 'Align items',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'direction',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'The space direction',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距方向',
            'en-US': 'The space direction',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'The space size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '间距大小',
            'en-US': 'The space size',
          },
        },
        setter: 'NumberSetter',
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
        'zh-CN': '间距',
        'en-US': 'Space',
      },
      screenshot: './screenshots/space.webp',
      schema: {
        componentName: 'ASpace',
        children: [
          {
            componentName: 'AButton',
            props: {},
            children: '按钮一',
          },
          {
            componentName: 'AButton',
            props: {},
            children: '按钮二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
