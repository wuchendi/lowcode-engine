import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (breadcrumb); see https://element.eleme.cn/#/zh-CN/component/breadcrumb
const meta = {
  componentName: 'ElBreadcrumb',
  title: {
    type: 'i18n',
    'zh-CN': '面包屑',
    'en-US': 'Breadcrumb',
  },
  description: {
    type: 'i18n',
    'zh-CN': '显示当前页面的路径，快速返回之前的任意页面。',
    'en-US':
      'Displays the location of the current page, making it easier to browser back.',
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
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符',
            'en-US': 'Separator character',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分隔符',
            'en-US': 'separator character',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'separatorClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标分隔符 class',
            'en-US': 'separatorClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标分隔符 class',
            'en-US': 'class name of icon separator',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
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
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '面包屑',
        'en-US': 'Breadcrumb',
      },
      screenshot: './screenshots/breadcrumb.webp',
      schema: {
        componentName: 'ElBreadcrumb',
        children: [
          {
            componentName: 'ElBreadcrumbItem',
            props: {},
            children: '首页',
          },
          {
            componentName: 'ElBreadcrumbItem',
            props: {},
            children: '当前页',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
