import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (radio); see https://ant.design/components/radio-cn
const meta = {
  componentName: 'Radio.Group',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 Group',
    'en-US': 'Radio Group',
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
  docUrl: 'https://ant.design/components/radio-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'block',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'block',
            'en-US': 'block',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '将 RadioGroup 宽度调整为其父宽度的选项',
            'en-US': 'Option to fit RadioGroup width to its parent width',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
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
            'en-US': 'The style type of radio button',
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
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的值',
            'en-US': 'Default selected value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认选中的值',
            'en-US': 'Default selected value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN':
              'RadioGroup 下所有 input[type="radio"] 的 name 属性。若未设置，则将回退到随机生成的名称',
            'en-US':
              'The name property of all input[type="radio"] children. If not set, it will fallback to a randomly generated name',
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
            'en-US': 'Set children optional',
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
        name: 'orientation',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'Orientation',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '排列方向',
            'en-US': 'Orientation',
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
            'zh-CN': '大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '大小，只对按钮样式生效',
            'en-US': 'The size of radio button style',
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
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于设置当前选中的值',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于设置当前选中的值',
            'en-US': 'Used for setting the currently selected value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'vertical',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '值为 true',
            'en-US': 'If true',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '值为 true，Radio Group 为垂直方向。与 orientation 同时存在，以 orientation 优先',
            'en-US':
              'If true, the Radio group will be vertical. Simultaneously existing with orientation, orientation takes priority',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
              'The callback function that is triggered when the state changes',
          },
          template:
            "onChange(...args) {\n  // The callback function that is triggered when the state changes\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        childWhitelist: ['Radio', 'Radio.Button'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '单选框 Group',
        'en-US': 'Radio Group',
      },
      screenshot: './screenshots/radio-group.webp',
      schema: {
        componentName: 'Radio.Group',
        props: {
          options: [
            {
              label: '选项一',
              value: 'a',
            },
            {
              label: '选项二',
              value: 'b',
            },
          ],
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
