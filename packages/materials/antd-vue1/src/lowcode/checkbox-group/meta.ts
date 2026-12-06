import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (checkbox); see https://1x.antdv.com/components/checkbox-cn/
const meta = {
  componentName: 'ACheckboxGroup',
  title: {
    type: 'i18n',
    'zh-CN': '多选框 Group',
    'en-US': 'Checkbox Group',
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
  docUrl: 'https://1x.antdv.com/components/checkbox-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的选项',
            'en-US': 'Default selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认选中的选项',
            'en-US': 'Default selected value',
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
            'zh-CN': '整组失效',
            'en-US': 'Disable all checkboxes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '整组失效',
            'en-US': 'Disable all checkboxes',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'CheckboxGroup 下所有 input[type="checkbox"] 的 name 属性',
            'en-US': 'The name property of all input[type="checkbox"] children',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'options',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定可选项',
            'en-US': 'Specifies options',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '指定可选项，可以通过 slot="label" slot-scope="option" 定制label',
            'en-US':
              'Specifies options, you can customize label with slot = "label" slot-scope="option"',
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
            'zh-CN': '指定选中的选项',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定选中的选项',
            'en-US': 'Used for setting the currently selected value.',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '变化时回调函数',
            'en-US':
              'The callback function that is triggered when the state changes.',
          },
          template:
            "onChange(extParams) {\n  // The callback function that is triggered when the state changes.\n  console.log('onChange', extParams)\n}",
        },
      ],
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
        'zh-CN': '多选框 Group',
        'en-US': 'Checkbox Group',
      },
      screenshot: './screenshots/checkbox-group.webp',
      schema: {
        componentName: 'ACheckboxGroup',
        props: {
          value: [],
        },
        children: [
          {
            componentName: 'ACheckbox',
            props: {
              value: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'ACheckbox',
            props: {
              value: 'b',
            },
            children: '选项二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
