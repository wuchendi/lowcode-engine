import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (descriptions); see https://ant.design/components/descriptions-cn
const meta = {
  componentName: 'Descriptions',
  title: {
    type: 'i18n',
    'zh-CN': '描述列表',
    'en-US': 'Descriptions',
  },
  description: {
    type: 'i18n',
    'zh-CN': '展示多个只读字段的组合。',
    'en-US': 'Display multiple read-only fields in a group.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://ant.design/components/descriptions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'bordered',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示边框',
            'en-US': 'bordered',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示边框',
            'en-US': 'Whether to display the border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'colon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'colon',
            'en-US': 'colon',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '配置 Descriptions.Item 的 colon 的默认值。表示是否显示 label 后面的冒号',
            'en-US':
              'Change default props colon value of Descriptions.Item. Indicates whether the colon after the label is displayed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'column',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'column',
            'en-US': 'column',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '一行的 DescriptionItems 数量，可以写成数字或支持响应式的对象写法 { xs: 8, sm: 16, md: 24}',
            'en-US':
              'The number of DescriptionItems in a row, could be an object (like { xs: 8, sm: 16, md: 24}) or a number',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 3,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表的操作区域',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述列表的操作区域，显示在右上方',
            'en-US':
              'The action area of the description list, placed at the top-right',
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
      {
        name: 'items',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表项内容',
            'en-US': 'items',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述列表项内容',
            'en-US': 'Describe the contents of the list item',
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
                    '() => ({"key":Math.random().toString(36).slice(2, 8),"label":"标签","children":"内容"})',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'label',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Label',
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
                        name: 'children',
                        title: {
                          type: 'i18n',
                          'zh-CN': '内容',
                          'en-US': 'Content',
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
                        name: 'span',
                        title: {
                          type: 'i18n',
                          'zh-CN': '列数',
                          'en-US': 'Span',
                        },
                        setter: 'NumberSetter',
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
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述布局',
            'en-US': 'Define description layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述布局',
            'en-US': 'Define description layout',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '列表的大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置列表的大小。可以设置为 medium 、small, 或不填',
            'en-US':
              'Set the size of the list. Can be set to medium,small, or not filled',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'large',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '描述列表的标题',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '描述列表的标题，显示在最顶部',
            'en-US': 'The title of the description list, placed at the top',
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
        'zh-CN': '描述列表',
        'en-US': 'Descriptions',
      },
      screenshot: './screenshots/descriptions.webp',
      schema: {
        componentName: 'Descriptions',
        props: {
          title: '描述列表',
          items: [
            {
              key: '1',
              label: '名称',
              children: '内容',
            },
            {
              key: '2',
              label: '状态',
              children: '正常',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
