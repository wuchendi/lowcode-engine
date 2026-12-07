import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (field); see https://vant-ui.github.io/vant/v2/#/zh-CN/field
const meta = {
  componentName: 'VanField',
  title: {
    type: 'i18n',
    'zh-CN': '输入框',
    'en-US': 'Field',
  },
  description: {
    type: 'i18n',
    'zh-CN': '表单中的输入框组件。',
    'en-US': 'Field',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/field',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前输入的值',
            'en-US': 'Field value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前输入的值',
            'en-US': 'Field value',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框左侧文本',
            'en-US': 'Field label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框左侧文本',
            'en-US': 'Field label',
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
            'zh-CN': '名称',
            'en-US': 'Name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '名称，提交表单的标识符',
            'en-US': 'Name',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框类型',
            'en-US': 'Input type',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '输入框类型, 可选值为 tel digitnumber textarea password 等',
            'en-US':
              'Input type, can be set to tel digitnumber textarea password',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'tel',
                value: 'tel',
              },
              {
                title: 'digit',
                value: 'digit',
              },
              {
                title: 'number',
                value: 'number',
              },
              {
                title: 'textarea',
                value: 'textarea',
              },
              {
                title: 'password',
                value: 'password',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'text',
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
            'zh-CN': '大小，可选值为 large',
            'en-US': 'Size，can be set to large',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'maxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入的最大字符数',
            'en-US': 'Max length of value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入的最大字符数',
            'en-US': 'Max length of value',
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位提示文字',
            'en-US': 'Input placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位提示文字',
            'en-US': 'Input placeholder',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示内边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示内边框',
            'en-US': 'Whether to show inner border',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用输入框',
            'en-US': 'Whether to disable field',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用输入框',
            'en-US': 'Whether to disable field',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否只读',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否只读',
            'en-US': 'Whether to be readonly',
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
            'zh-CN': '是否在 label 后面添加冒号',
            'en-US': 'Whether to display colon after label',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'required',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示表单必填星号',
            'en-US': 'required',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示表单必填星号',
            'en-US': 'Whether to show required mark',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'center',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使内容垂直居中',
            'en-US': 'center',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使内容垂直居中',
            'en-US': 'Whether to center content vertically',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否启用清除图标',
            'en-US': 'Whether to be clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否启用清除图标，点击清除图标后会清空输入框',
            'en-US': 'Whether to be clearable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '显示清除图标的时机',
            'en-US': 'clearTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '显示清除图标的时机，always 表示输入框不为空时展示，focus 表示输入框聚焦且不为空时展示',
            'en-US':
              'When to display the clear icon, always means to display the icon when value is not empty, focus means to display the icon when input is focused',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'focus',
      },
      {
        name: 'clickable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启点击反馈',
            'en-US': 'clickable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启点击反馈',
            'en-US': 'Whether to show click feedback when clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'isLink',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'isLink',
            'en-US': 'isLink',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示右侧箭头并开启点击反馈',
            'en-US': 'Whether to show link icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自动聚焦',
            'en-US': 'Whether to auto focus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否自动聚焦，iOS 系统不支持该属性',
            'en-US': 'Whether to auto focus, unsupported in iOS',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showWordLimit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示字数统计',
            'en-US': 'showWordLimit',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示字数统计，需要设置maxlength属性',
            'en-US':
              'Whether to show word limit, need to set the maxlength prop',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否将输入内容标红',
            'en-US': 'error',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将输入内容标红',
            'en-US': 'Whether to show error info',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'errorMessage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '底部错误提示文案',
            'en-US': 'Error message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '底部错误提示文案，为空时不展示',
            'en-US': 'Error message',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入内容格式化函数',
            'en-US': 'Input value formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入内容格式化函数',
            'en-US': 'Input value formatter',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'formatTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化函数触发的时机',
            'en-US': 'formatTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化函数触发的时机，可选值为 onBlur',
            'en-US': 'When to format value，can be set to onBlur',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'onChange',
      },
      {
        name: 'arrowDirection',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '箭头方向',
            'en-US': 'arrowDirection',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '箭头方向，可选值为 left up down',
            'en-US': 'Can be set to left up down',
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
                title: 'up',
                value: 'up',
              },
              {
                title: 'down',
                value: 'down',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'labelClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧文本额外类名',
            'en-US': 'Label className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧文本额外类名',
            'en-US': 'Label className',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧文本宽度',
            'en-US': 'Label width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧文本宽度，默认单位为px',
            'en-US': 'Label width',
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
        defaultValue: '6.2em',
      },
      {
        name: 'labelAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧文本对齐方式',
            'en-US': 'Label align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧文本对齐方式，可选值为 center right',
            'en-US': 'Label align, can be set to center right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'inputAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框对齐方式',
            'en-US': 'Input align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框对齐方式，可选值为 center right',
            'en-US': 'Input align, can be set to center right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'errorMessageAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '错误提示文案对齐方式',
            'en-US': 'Error message align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '错误提示文案对齐方式，可选值为 center right',
            'en-US': 'Error message align, can be set to center right',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'center',
                value: 'center',
              },
              {
                title: 'right',
                value: 'right',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'left',
      },
      {
        name: 'autosize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否自适应内容高度',
            'en-US': 'autosize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否自适应内容高度，只对 textarea 有效，可传入对象,如 { maxHeight: 100, minHeight: 50 }，单位为px',
            'en-US':
              'Textarea auto resize，can accept an object,e.g. { maxHeight: 100, minHeight: 50 }',
          },
        },
        setter: [
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'leftIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接',
            'en-US': 'Left side icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '左侧图标名称或图片链接',
            'en-US': 'Left side icon name',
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
      },
      {
        name: 'rightIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '右侧图标名称或图片链接',
            'en-US': 'Right side icon name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '右侧图标名称或图片链接',
            'en-US': 'Right side icon name',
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
      },
      {
        name: 'iconPrefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '图标类名前缀',
            'en-US': 'Icon className prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类名前缀，同 Icon 组件的 class-prefix 属性',
            'en-US': 'Icon className prefix',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'van-icon',
      },
      {
        name: 'rules',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单校验规则',
            'en-US': 'Form validation rules',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单校验规则，详见 Form 组件',
            'en-US': 'Form validation rules',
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
                        name: 'trigger',
                        title: {
                          type: 'i18n',
                          'zh-CN': '触发时机',
                          'en-US': 'Trigger',
                        },
                        setter: {
                          componentName: 'RadioGroupSetter',
                          props: {
                            options: [
                              {
                                title: 'onChange',
                                value: 'onChange',
                              },
                              {
                                title: 'onSubmit',
                                value: 'onSubmit',
                              },
                              {
                                title: 'onBlur',
                                value: 'onBlur',
                              },
                            ],
                          },
                        },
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
                      {
                        name: 'formatter',
                        title: {
                          type: 'i18n',
                          'zh-CN': '格式化函数',
                          'en-US': 'Formatter',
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
        name: 'autocomplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autocomplete',
            'en-US': 'autocomplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input 标签原生的自动完成属性',
            'en-US': 'autocomplete attribute of native input element',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'input',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框',
            'en-US': 'Custom input',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义输入框，使用此插槽后，与输入框相关的属性和事件将失效。在 Form 组件进行表单校验时，会使用 input 插槽中子组件的 value，而不是 Field 组件的 value。',
            'en-US': 'Custom input',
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
        name: 'left-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框头部图标',
            'en-US': 'Custom left icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义输入框头部图标',
            'en-US': 'Custom left icon',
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
        name: 'right-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框尾部图标',
            'en-US': 'Custom right icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义输入框尾部图标',
            'en-US': 'Custom right icon',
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
        name: 'button',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框尾部按钮',
            'en-US': 'Insert button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义输入框尾部按钮',
            'en-US': 'Insert button',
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
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框最右侧的额外内容',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义输入框最右侧的额外内容',
            'en-US': 'Custom content on the right',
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
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '输入框内容变化时触发',
            'en-US': 'Emitted when input value changed',
          },
          template:
            "onInput(extParams) {\n  // Emitted when input value changed\n  console.log('onInput', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '输入框获得焦点时触发',
            'en-US': 'Emitted when input is focused',
          },
          template:
            "onFocus(extParams) {\n  // Emitted when input is focused\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '输入框失去焦点时触发',
            'en-US': 'Emitted when input is blurred',
          },
          template:
            "onBlur(extParams) {\n  // Emitted when input is blurred\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '点击清除按钮时触发',
            'en-US': 'Emitted when the clear icon is clicked',
          },
          template:
            "onClear(extParams) {\n  // Emitted when the clear icon is clicked\n  console.log('onClear', extParams)\n}",
        },
        {
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击 Field 时触发',
            'en-US': 'Emitted when component is clicked',
          },
          template:
            "onClick(extParams) {\n  // Emitted when component is clicked\n  console.log('onClick', extParams)\n}",
        },
        {
          name: 'onClick-input',
          description: {
            type: 'i18n',
            'zh-CN': '点击输入区域时触发',
            'en-US': 'Emitted when the input is clicked',
          },
          template:
            "onClickInput(extParams) {\n  // Emitted when the input is clicked\n  console.log('onClickInput', extParams)\n}",
        },
        {
          name: 'onClick-left-icon',
          description: {
            type: 'i18n',
            'zh-CN': '点击左侧图标时触发',
            'en-US': 'Emitted when the left icon is clicked',
          },
          template:
            "onClickLeftIcon(extParams) {\n  // Emitted when the left icon is clicked\n  console.log('onClickLeftIcon', extParams)\n}",
        },
        {
          name: 'onClick-right-icon',
          description: {
            type: 'i18n',
            'zh-CN': '点击右侧图标时触发',
            'en-US': 'Emitted when the right icon is clicked',
          },
          template:
            "onClickRightIcon(extParams) {\n  // Emitted when the right icon is clicked\n  console.log('onClickRightIcon', extParams)\n}",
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
        'zh-CN': '输入框',
        'en-US': 'Field',
      },
      screenshot: './screenshots/field.webp',
      schema: {
        componentName: 'VanField',
        props: {
          label: '名称',
          placeholder: '请输入',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
