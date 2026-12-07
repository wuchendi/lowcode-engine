import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (breadcrumb); see https://1x.antdv.com/components/breadcrumb-cn/
const meta = {
  componentName: 'ABreadcrumbItem',
  title: {
    type: 'i18n',
    'zh-CN': '面包屑 Item',
    'en-US': 'Breadcrumb Item',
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
  docUrl: 'https://1x.antdv.com/components/breadcrumb-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'href',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'href',
            'en-US': 'href',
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
            'en-US': 'overlay',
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
            'en-US': 'click',
          },
          template:
            "onClick(extParams) {\n  // click\n  console.log('onClick', extParams)\n}",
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
        'zh-CN': '面包屑 Item',
        'en-US': 'Breadcrumb Item',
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
