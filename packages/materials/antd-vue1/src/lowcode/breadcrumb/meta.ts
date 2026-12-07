import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (breadcrumb); see https://1x.antdv.com/components/breadcrumb-cn/
const meta = {
  componentName: 'ABreadcrumb',
  title: {
    type: 'i18n',
    'zh-CN': '面包屑',
    'en-US': 'Breadcrumb',
  },
  description: {
    type: 'i18n',
    'zh-CN': '显示当前页面在系统层级结构中的位置，并能向上返回。',
    'en-US':
      'A breadcrumb displays the current location within a hierarchy. It allows going back to states higher up in the hierarchy.',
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
        name: 'itemRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义链接函数',
            'en-US': 'Custom item renderer',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义链接函数，和 vue-router 配置使用， 也可使用 slot="itemRender" 和 slot-scope="props"',
            'en-US':
              'Custom item renderer, slot="itemRender" and slot-scope="{route, params, routes, paths}"',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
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
            'en-US': 'Routing parameters',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '路由的参数',
            'en-US': 'Routing parameters',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'routes',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'router 的路由栈信息',
            'en-US': 'routes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'router 的路由栈信息',
            'en-US': 'The routing stack information of router',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  type: 'JSFunction',
                  value:
                    '() => ({"path":Math.random().toString(36).slice(2, 8),"breadcrumbName":"页面"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'breadcrumbName',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'path',
                        title: {
                          type: 'i18n',
                          'zh-CN': '路径',
                          'en-US': 'Path',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                    ],
                  },
                },
              },
              childrenKey: 'children',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符自定义',
            'en-US': 'Custom separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分隔符自定义',
            'en-US': 'Custom separator',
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
        componentName: 'ABreadcrumb',
        children: [
          {
            componentName: 'ABreadcrumbItem',
            props: {},
            children: '首页',
          },
          {
            componentName: 'ABreadcrumbItem',
            props: {},
            children: '当前页',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
