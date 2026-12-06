import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (breadcrumb); see https://antdv.com/components/breadcrumb-cn
const meta = {
  componentName: 'ABreadcrumbItem',
  title: {
    type: 'i18n',
    'zh-CN': '面包屑 BreadcrumbItem',
    'en-US': 'Breadcrumb BreadcrumbItem',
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
  docUrl: 'https://antdv.com/components/breadcrumb-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'href',
            'en-US': 'Target of hyperlink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'href',
            'en-US': 'Target of hyperlink',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'overlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'overlay',
            'en-US': 'The dropdown menu',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'overlay',
            'en-US': 'The dropdown menu',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '单击事件',
            'en-US': 'handler to handle click event',
          },
          template:
            "onClick(extParams) {\n  // handler to handle click event\n  console.log('onClick', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ABreadcrumb'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '面包屑 BreadcrumbItem',
        'en-US': 'Breadcrumb BreadcrumbItem',
      },
      screenshot: './screenshots/breadcrumb-item.webp',
      schema: {
        componentName: 'ABreadcrumbItem',
        props: {},
        children: '面包屑',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
