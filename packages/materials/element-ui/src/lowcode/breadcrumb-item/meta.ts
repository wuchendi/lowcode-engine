import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (breadcrumb); see https://element.eleme.cn/#/zh-CN/component/breadcrumb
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/breadcrumb',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'to',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '路由跳转对象',
            'en-US': 'to',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '路由跳转对象，同 vue-router 的 to',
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
            'zh-CN': '在使用 to 进行路由跳转时',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '在使用 to 进行路由跳转时，启用 replace 将不会向 history 添加新记录',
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
