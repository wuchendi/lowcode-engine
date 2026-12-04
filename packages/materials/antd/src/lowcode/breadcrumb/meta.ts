import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (breadcrumb); see https://ant.design/components/breadcrumb-cn
const meta = {
  componentName: 'Breadcrumb',
  title: '面包屑',
  group: 'Ant Design 组件',
  category: '导航',
  docUrl: 'https://ant.design/components/breadcrumb-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'dropdownIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义下拉图标',
            'en-US': 'dropdownIcon',
          },
          tip: '自定义下拉图标',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '路由栈信息',
            'en-US': 'items',
          },
          tip: '路由栈信息（>=5.3.0 推荐使用，旧版请使用 Breadcrumb.Item 子组件方式）',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义链接函数',
            'en-US': 'itemRender',
          },
          tip: '自定义链接函数，和 react-router 配合使用，详见示例',
        },
        setter: [
          {
            componentName: 'FunctionSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'params',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '路由的参数',
            'en-US': 'params',
          },
          tip: '路由的参数',
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符自定义',
            'en-US': 'separator',
          },
          tip: '分隔符自定义',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
    component: {},
  },
  snippets: [
    {
      title: '面包屑',
      screenshot: './screenshots/breadcrumb.webp',
      schema: {
        componentName: 'Breadcrumb',
        props: {
          items: [
            {
              title: '首页',
            },
            {
              title: '列表',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
