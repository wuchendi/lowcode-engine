import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (form-model); see https://1x.antdv.com/components/form-model-cn/
const meta = {
  componentName: 'AFormModelItem',
  title: {
    type: 'i18n',
    'zh-CN': '表单 FormModelItem',
    'en-US': 'FormModelItem',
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
  docUrl: 'https://1x.antdv.com/components/form-model-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'prop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单域 model 字段',
            'en-US': 'A key of model',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单域 model 字段，在使用 validate、resetFields 方法的情况下，该属性是必填的',
            'en-US':
              'a key of model. In the use of validate and resetFields method, the attribute is required',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'rules',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单验证规则',
            'en-US': 'Validation rules of form',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单验证规则',
            'en-US': 'validation rules of form',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  required: true,
                  message: '必填项',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'required',
                        title: {
                          type: 'i18n',
                          'zh-CN': '是否必填',
                          'en-US': 'Required',
                        },
                        setter: 'BoolSetter',
                        isRequired: true,
                      },
                      {
                        name: 'message',
                        title: {
                          type: 'i18n',
                          'zh-CN': '错误信息',
                          'en-US': 'Message',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'type',
                        title: {
                          type: 'i18n',
                          'zh-CN': '类型',
                          'en-US': 'Type',
                        },
                        setter: {
                          componentName: 'SelectSetter',
                          props: {
                            options: [
                              {
                                title: 'string',
                                value: 'string',
                              },
                              {
                                title: 'number',
                                value: 'number',
                              },
                              {
                                title: 'boolean',
                                value: 'boolean',
                              },
                              {
                                title: 'url',
                                value: 'url',
                              },
                              {
                                title: 'email',
                                value: 'email',
                              },
                            ],
                          },
                        },
                      },
                      {
                        name: 'min',
                        title: {
                          type: 'i18n',
                          'zh-CN': '最小值',
                          'en-US': 'Min',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'max',
                        title: {
                          type: 'i18n',
                          'zh-CN': '最大值',
                          'en-US': 'Max',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'len',
                        title: {
                          type: 'i18n',
                          'zh-CN': '长度',
                          'en-US': 'Length',
                        },
                        setter: 'NumberSetter',
                      },
                      {
                        name: 'whitespace',
                        title: {
                          type: 'i18n',
                          'zh-CN': '禁止空白',
                          'en-US': 'Whitespace',
                        },
                        setter: 'BoolSetter',
                      },
                      {
                        name: 'validator',
                        title: {
                          type: 'i18n',
                          'zh-CN': '自定义校验',
                          'en-US': 'Validator',
                        },
                        setter: 'FunctionSetter',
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
        name: 'autoLink',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动关联表单域',
            'en-US': 'autoLink',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否自动关联表单域，对于大部分情况都可以使用自动关联，如果不满足自动关联的条件，可以手动关联，参见下方注意事项',
            'en-US':
              'Whether to automatically associate form fields. In most cases, you can use automatic association. If the conditions for automatic association are not met, you can manually associate them. See the notes below.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'colon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '配合 label 属性使用',
            'en-US': 'Used with label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '配合 label 属性使用，表示是否显示 label 后面的冒号',
            'en-US': 'Used with label, whether to display : after label text.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '额外的提示信息',
            'en-US': 'The extra prompt message',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '额外的提示信息，和 help 类似，当需要错误信息和提示文案同时出现时，可以使用这个。',
            'en-US':
              'The extra prompt message. It is similar to help. Usage example: to display error message and prompt message at the same time.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'hasFeedback',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hasFeedback',
            'en-US': 'Used with validateStatus',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '配合 validateStatus 属性使用，展示校验状态图标，建议只配合 Input 组件使用',
            'en-US':
              'Used with validateStatus, this option specifies the validation status icon. Recommended to be used only with Input.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'help',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '提示信息',
            'en-US': 'The prompt message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提示信息，如不设置，则会根据校验规则自动生成',
            'en-US':
              'The prompt message. If not provided, the prompt message will be generated by the validation rule.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'htmlFor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'htmlFor',
            'en-US': 'Sub label htmlFor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置子元素 label htmlFor 属性',
            'en-US': 'Set sub label htmlFor.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label 标签的文本',
            'en-US': 'Label text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'label 标签的文本',
            'en-US': 'Label text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'label 标签布局',
            'en-US': 'The layout of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'label 标签布局，同  组件，设置 span offset 值，如 {span: 3, offset: 12} 或 sm: {span: 3, offset: 12}',
            'en-US':
              'The layout of label. You can set span offset to something like {span: 3, offset: 12} or sm: {span: 3, offset: 12} same as with',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'labelAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签文本对齐方式',
            'en-US': 'Text align of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签文本对齐方式',
            'en-US': 'text align of label',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'left',
                value: 'left',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'required',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否必填',
            'en-US': 'Whether provided or not',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否必填，如不设置，则会根据校验规则自动生成',
            'en-US':
              'Whether provided or not, it will be generated by the validation rule.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'validateStatus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'The validation status',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "校验状态，如不设置，则会根据校验规则自动生成，可选：'success' 'warning' 'error' 'validating'",
            'en-US':
              "The validation status. If not provided, it will be generated by validation rule. options: 'success' 'warning' 'error' 'validating'",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'wrapperCol',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '需要为输入控件设置布局样式时',
            'en-US': 'wrapperCol',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '需要为输入控件设置布局样式时，使用该属性，用法同 labelCol',
            'en-US': 'The layout for input controls, same as labelCol',
          },
        },
        setter: 'JsonSetter',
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
      nestingRule: {
        parentWhitelist: ['AFormModel'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '表单 FormModelItem',
        'en-US': 'FormModelItem',
      },
      screenshot: './screenshots/form-model-item.webp',
      schema: {
        componentName: 'AFormModelItem',
        props: {
          label: '名称',
        },
        children: [
          {
            componentName: 'AInput',
            props: {},
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
