import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (breadcrumb); see https://ant.design/components/breadcrumb-cn
const meta = {
  componentName: 'Breadcrumb',
  title: {
    type: 'i18n',
    'zh-CN': '面包屑',
    'en-US': 'Breadcrumb',
  },
  description: {
    type: 'i18n',
    'zh-CN': '显示当前页面在系统层级结构中的位置，并能向上返回。',
    'en-US':
      'Display the current location within a hierarchy. And allow going back to states higher up in the hierarchy.',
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
            'en-US': 'Custom dropdown icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下拉图标',
            'en-US': 'Custom dropdown icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'Icon',
              nameProp: 'type',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
          {
            componentName: 'StringSetter',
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
          tip: {
            type: 'i18n',
            'zh-CN':
              '路由栈信息（>=5.3.0 推荐使用，旧版请使用 Breadcrumb.Item 子组件方式）',
            'en-US':
              'The routing stack information of router (>=5.3.0 recommended, use Breadcrumb.Item children for older versions)',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  title: '页面',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'title',
                        title: {
                          type: 'i18n',
                          'zh-CN': '标题',
                          'en-US': 'Title',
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
                        isRequired: true,
                      },
                      {
                        name: 'href',
                        title: {
                          type: 'i18n',
                          'zh-CN': '地址',
                          'en-US': 'URL',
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
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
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
            'zh-CN': '自定义链接函数，和 react-router 配合使用，详见示例',
            'en-US':
              'Custom item renderer, work with react-router, see example',
          },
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
      title: {
        type: 'i18n',
        'zh-CN': '面包屑',
        'en-US': 'Breadcrumb',
      },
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
