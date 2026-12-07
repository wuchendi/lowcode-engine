import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (anchor); see https://1x.antdv.com/components/anchor-cn/
const meta = {
  componentName: 'AAnchorLink',
  title: {
    type: 'i18n',
    'zh-CN': '锚点 Link',
    'en-US': 'Anchor Link',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航',
    'en-US': 'Navigation',
  },
  docUrl: 'https://1x.antdv.com/components/anchor-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '锚点链接',
            'en-US': 'Target of hyperlink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '锚点链接',
            'en-US': 'target of hyperlink',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '文字内容',
            'en-US': 'Content of hyperlink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文字内容',
            'en-US': 'content of hyperlink',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'target',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'target',
            'en-US': 'target',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '该属性指定在何处显示链接的资源。',
            'en-US': 'Specifies where to display the linked URL',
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
    component: {
      nestingRule: {
        parentWhitelist: ['AAnchor'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '锚点 Link',
        'en-US': 'Anchor Link',
      },
      screenshot: './screenshots/anchor-link.webp',
      schema: {
        componentName: 'AAnchorLink',
        props: {
          href: '#anchor',
          title: '锚点',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
