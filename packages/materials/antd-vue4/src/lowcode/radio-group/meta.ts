import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (radio); see https://antdv.com/components/radio-cn
const meta = {
  componentName: 'ARadioGroup',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 RadioGroup',
    'en-US': 'Radio RadioGroup',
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
  docUrl: 'https://antdv.com/components/radio-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'buttonStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'buttonStyle',
            'en-US': 'buttonStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'RadioButton 的风格样式，目前有描边和填色两种风格',
            'en-US': 'style type of radio button',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outline',
                value: 'outline',
              },
              {
                title: 'solid',
                value: 'solid',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outline',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁选所有子单选器',
            'en-US': 'Disable all radio buttons',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁选所有子单选器',
            'en-US': 'Disable all radio buttons',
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
            'zh-CN': 'RadioGroup 下所有 input[type="radio"] 的 name 属性',
            'en-US': 'The name property of all input[type="radio"] children',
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
            'zh-CN': '以配置形式设置子元素',
            'en-US': 'Children optional',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '以配置形式设置子元素',
            'en-US': 'set children optional',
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
        name: 'optionType',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'optionType',
            'en-US': 'Radio optionType',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于设置 Radio options 类型',
            'en-US': 'Set Radio optionType',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'button',
                value: 'button',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小，只对按钮样式生效',
            'en-US': 'size for radio button style',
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
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'v-model:value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于设置当前选中的值',
            'en-US': 'v-model:value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于设置当前选中的值',
            'en-US': 'Used for setting the currently selected value.',
          },
        },
        setter: 'StringSetter',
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
            'zh-CN': '选项变化时的回调函数',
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
        'zh-CN': '单选框 RadioGroup',
        'en-US': 'Radio RadioGroup',
      },
      screenshot: './screenshots/radio-group.webp',
      schema: {
        componentName: 'ARadioGroup',
        props: {
          value: 'a',
        },
        children: [
          {
            componentName: 'ARadio',
            props: {
              value: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'ARadio',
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
