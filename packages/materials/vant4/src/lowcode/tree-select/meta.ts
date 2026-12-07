import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (tree-select); see https://vant-ui.github.io/vant/#/zh-CN/tree-select
const meta = {
  componentName: 'VanTreeSelect',
  title: {
    type: 'i18n',
    'zh-CN': '分类选择',
    'en-US': 'TreeSelect',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于从一组相关联的数据集合中进行选择。',
    'en-US': 'Used to select from a set of related data sets.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '导航组件',
    'en-US': 'Navigation Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/tree-select',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model:main-active-index',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧选中项的索引',
            'en-US': 'v-model:main-active-index',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧选中项的索引',
            'en-US': 'The index of selected parent node',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'v-model:active-id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧选中项的 id',
            'en-US': 'Id of selected item',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧选中项的 id，支持传入数组',
            'en-US': 'Id of selected item',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分类显示所需的数据',
            'en-US': 'items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分类显示所需的数据',
            'en-US': 'Required datasets for the component',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  text: '分类',
                  children: [],
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'text',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Text',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'badge',
                        title: {
                          type: 'i18n',
                          'zh-CN': '徽标',
                          'en-US': 'Badge',
                        },
                        setter: [
                          {
                            componentName: 'StringSetter',
                          },
                          {
                            componentName: 'NumberSetter',
                          },
                        ],
                      },
                      {
                        name: 'dot',
                        title: {
                          type: 'i18n',
                          'zh-CN': '小红点',
                          'en-US': 'Dot',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'children',
                        title: {
                          type: 'i18n',
                          'zh-CN': '选项',
                          'en-US': 'Options',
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
                                    '() => ({"text":"选项","id":Math.random().toString(36).slice(2, 8)})',
                                },
                                props: {
                                  config: {
                                    items: [
                                      {
                                        name: 'text',
                                        title: {
                                          type: 'i18n',
                                          'zh-CN': '文本',
                                          'en-US': 'Text',
                                        },
                                        setter: 'StringSetter',
                                        isRequired: true,
                                      },
                                      {
                                        name: 'id',
                                        title: {
                                          type: 'i18n',
                                          'zh-CN': '唯一标识',
                                          'en-US': 'ID',
                                        },
                                        setter: [
                                          {
                                            componentName: 'StringSetter',
                                          },
                                          {
                                            componentName: 'NumberSetter',
                                          },
                                        ],
                                        isRequired: true,
                                      },
                                      {
                                        name: 'disabled',
                                        title: {
                                          type: 'i18n',
                                          'zh-CN': '是否禁用',
                                          'en-US': 'Disabled',
                                        },
                                        setter: 'BoolSetter',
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
        name: 'height',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '高度',
            'en-US': 'Height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '高度，默认单位为px',
            'en-US': 'Height',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '300',
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧项最大选中个数',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧项最大选中个数',
            'en-US': 'Maximum number of selected items',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'selectedIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧栏选中状态的图标',
            'en-US': 'Selected icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧栏选中状态的图标',
            'en-US': 'Selected icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'vant',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'success',
      },
      {
        name: 'nav-text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义导航名称',
            'en-US': 'nav-text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义导航名称',
            'en-US': 'Custom name of the parent node',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'content',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义右侧区域内容',
            'en-US': 'Custom right content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义右侧区域内容',
            'en-US': 'Custom right content',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onClickNav',
          description: {
            type: 'i18n',
            'zh-CN': '点击左侧导航时触发',
            'en-US': 'Emitted when parent node is selected',
          },
          template:
            "onClickNav(extParams) {\n  // Emitted when parent node is selected\n  console.log('onClickNav', extParams)\n}",
        },
        {
          name: 'onClickItem',
          description: {
            type: 'i18n',
            'zh-CN': '点击右侧选择项时触发',
            'en-US': 'Emitted when item is selected',
          },
          template:
            "onClickItem(extParams) {\n  // Emitted when item is selected\n  console.log('onClickItem', extParams)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '分类选择',
        'en-US': 'TreeSelect',
      },
      screenshot: './screenshots/tree-select.webp',
      schema: {
        componentName: 'VanTreeSelect',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
