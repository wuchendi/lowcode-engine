import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (cascader); see https://ant.design/components/cascader-cn
const meta = {
  componentName: 'Cascader.Panel',
  title: {
    type: 'i18n',
    'zh-CN': '级联选择 Panel',
    'en-US': 'Cascader Panel',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://ant.design/components/cascader-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'changeOnSelect',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单选时生效',
            'en-US': 'changeOnSelect',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '单选时生效（multiple 下始终都可以选择），点选每级菜单选项值都会发生变化。',
            'en-US':
              'Change value on each selection if set to true, see above demo for details',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认的选中项',
            'en-US': 'Initial selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认的选中项',
            'en-US': 'Initial selected value',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'Whether disabled select',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'Whether disabled select',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'expandIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义次级菜单展开图标',
            'en-US': 'expandIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义次级菜单展开图标',
            'en-US': 'Customize the current item expand icon',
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
        name: 'expandTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '次级菜单的展开方式',
            'en-US': 'expandTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "次级菜单的展开方式，可选 'click' 和 'hover'",
            'en-US':
              'expand current item when click or hover, one of click hover',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'click',
      },
      {
        name: 'fieldNames',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fieldNames',
            'en-US': 'fieldNames',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 options 中 label value children 的字段',
            'en-US': 'Custom field name for label and value and children',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'loadData',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于动态加载选项',
            'en-US': 'To load option lazily',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于动态加载选项，无法与 showSearch 一起使用',
            'en-US':
              'To load option lazily, and it cannot work with showSearch',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'loadingIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的加载图标',
            'en-US': 'Customize the loading icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的加载图标',
            'en-US': 'Customize the loading icon',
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
        name: 'notFoundContent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'notFoundContent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当下拉列表为空时显示的内容',
            'en-US': 'Specify content to show when no result matches',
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
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选项数据源',
            'en-US': 'The data options of cascade',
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
                    '() => ({"label":"选项","value":Math.random().toString(36).slice(2, 8)})',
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
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '值',
                          'en-US': 'Value',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'The selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定选中项',
            'en-US': 'The selected value',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: 'StringSetter',
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'multiple',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '支持多选节点',
            'en-US': 'Support multiple or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '支持多选节点',
            'en-US': 'Support multiple or not',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'showCheckedStrategy',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '定义选中项回填的方式',
            'en-US': 'showCheckedStrategy',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '定义选中项回填的方式（仅在 multiple 为 true 时生效）。Cascader.SHOW_CHILD: 只显示选中的子节点。Cascader.SHOW_PARENT: 只显示父节点（当父节点下所有子节点都选中时）。',
            'en-US':
              'The way to show selected items in the box (only effective when multiple is true). Cascader.SHOW_CHILD: just show child treeNode. Cascader.SHOW_PARENT: just show parent treeNode (when all child treeNode under the parent treeNode are checked)',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'SHOW_PARENT',
                value: 'SHOW_PARENT',
              },
              {
                title: 'SHOW_CHILD',
                value: 'SHOW_CHILD',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'SHOW_PARENT',
      },
      {
        name: 'optionRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义渲染下拉选项',
            'en-US': 'optionRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义渲染下拉选项',
            'en-US': 'Customize the rendering dropdown options',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '选择完成后的回调',
            'en-US': 'Callback when finishing cascader select',
          },
          template:
            "onChange(...args) {\n  // Callback when finishing cascader select\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '级联选择 Panel',
        'en-US': 'Cascader Panel',
      },
      screenshot: './screenshots/cascader-panel.webp',
      schema: {
        componentName: 'Cascader.Panel',
        props: {
          options: [
            {
              label: '选项一',
              value: 'a',
              children: [
                {
                  label: '子选项',
                  value: 'a-1',
                },
              ],
            },
            {
              label: '选项二',
              value: 'b',
              children: [
                {
                  label: '子选项',
                  value: 'b-1',
                },
              ],
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
