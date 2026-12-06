import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (breadcrumb); see https://element-plus.org/zh-CN/component/breadcrumb.html
const meta = {
  componentName: 'ElBreadcrumbItem',
  title: {
    type: 'i18n',
    'zh-CN': '面包屑 BreadcrumbItem',
    'en-US': 'Breadcrumb BreadcrumbItem',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/breadcrumb.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'to',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '路由跳转目标',
            'en-US': 'to',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '路由跳转目标，同 vue-router 的 to 属性',
            'en-US': 'target route of the link, same as to of vue-router',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'replace',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '如果设置该属性为 true',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '如果设置该属性为 true, 导航将不会留下历史记录',
            'en-US': 'if true, the navigation will not leave a history record',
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
    component: {
      nestingRule: {
        parentWhitelist: ['ElBreadcrumb'],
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
        componentName: 'ElBreadcrumbItem',
        props: {},
        children: '面包屑',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
