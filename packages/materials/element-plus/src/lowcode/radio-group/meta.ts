import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (radio); see https://element-plus.org/zh-CN/component/radio.html
const meta = {
  componentName: 'ElRadioGroup',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 RadioGroup',
    'en-US': 'Radio RadioGroup',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/radio.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定值',
            'en-US': 'binding value',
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
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '单选框按钮或边框按钮的大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单选框按钮或边框按钮的大小',
            'en-US': 'the size of radio buttons or bordered radios',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'default',
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'whether the nesting radios are disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'textColor',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'textColor',
            'en-US': 'textColor',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮形式的 Radio 激活时的文本颜色',
            'en-US': 'font color when button is active',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#ffffff',
      },
      {
        name: 'fill',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fill',
            'en-US': 'fill',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '按钮形式的 Radio 激活时的填充色和边框色',
            'en-US': 'border and background color when button is active',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#409eff',
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ariaLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '与 RadioGroup 中的 aria-label 属性相同',
            'en-US': 'same as aria-label in RadioGroup',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 name 属性',
            'en-US': 'Native name attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 name 属性',
            'en-US': 'native name attribute',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 id 属性',
            'en-US': 'Native id attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 id 属性',
            'en-US': 'native id attribute',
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
            'zh-CN': '选项的数据源',
            'en-US': 'Data of the options',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选项的数据源， value 的 key 和 label 和  disabled可以通过 props自定义.',
            'en-US':
              'data of the options, the key of value and label and disabled can be customize by props',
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
        name: 'props',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'options 的配置',
            'en-US': 'Configuration options',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'options 的配置',
            'en-US': 'configuration options',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于渲染选项的组件类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于渲染选项的组件类型（例如 &#39;button&#39;）',
            'en-US': "component type to render options (e.g. 'button')",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'radio',
                value: 'radio',
              },
              {
                title: 'button',
                value: 'button',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'radio',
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
            'zh-CN': '绑定值变化时触发的事件',
            'en-US': 'triggers when the bound value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the bound value changes\n  console.log('onChange', ...args)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      noPlaceholder: true,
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
        componentName: 'ElRadioGroup',
        props: {
          modelValue: 'a',
        },
        children: [
          {
            componentName: 'ElRadio',
            props: {
              label: 'a',
            },
            children: '选项一',
          },
          {
            componentName: 'ElRadio',
            props: {
              label: 'b',
            },
            children: '选项二',
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
