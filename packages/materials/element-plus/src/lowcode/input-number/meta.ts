import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (input-number); see https://element-plus.org/zh-CN/component/input-number.html
const meta = {
  componentName: 'ElInputNumber',
  title: {
    type: 'i18n',
    'zh-CN': '数字输入框',
    'en-US': 'Input',
  },
  description: {
    type: 'i18n',
    'zh-CN': '仅允许输入标准的数字值，可定义范围',
    'en-US': 'Input numerical values with a customizable range.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/input-number.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'binding value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '计数器允许的最小值',
            'en-US': 'The minimum allowed value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置计数器允许的最小值',
            'en-US': 'the minimum allowed value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '计数器允许的最大值',
            'en-US': 'The maximum allowed value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置计数器允许的最大值',
            'en-US': 'the maximum allowed value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '计数器步长',
            'en-US': 'Incremental step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '计数器步长',
            'en-US': 'incremental step',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 1,
      },
      {
        name: 'stepStrictly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'stepStrictly',
            'en-US': 'stepStrictly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否只能输入 step 的倍数',
            'en-US': 'whether input value can only be multiple of step',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'precision',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'Precision of input value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '数值精度',
            'en-US': 'precision of input value',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '计数器尺寸',
            'en-US': 'Size of the component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '计数器尺寸',
            'en-US': 'size of the component',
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
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 readonly 属性',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 readonly 属性，是否只读',
            'en-US': 'same as readonly in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用状态',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用状态',
            'en-US': 'whether the component is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'controls',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用控制按钮',
            'en-US': 'controls',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用控制按钮',
            'en-US': 'whether to enable the control buttons',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'controlsPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制按钮位置',
            'en-US': 'controlsPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制按钮位置',
            'en-US': 'position of the control buttons',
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
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input name 属性',
            'en-US': 'same as name in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '等价于原生 input aria-label 属性',
            'en-US': 'same as aria-label in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input placeholder 属性',
            'en-US': 'same as placeholder in native input',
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
            'zh-CN': 'id',
            'en-US': 'id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input id 属性',
            'en-US': 'same as id in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'valueOnClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当输入框被清空时显示的值',
            'en-US': 'valueOnClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当输入框被清空时显示的值',
            'en-US': 'value should be set when input box is cleared',
          },
        },
        setter: [
          {
            componentName: 'RadioGroupSetter',
            props: {
              options: [
                {
                  title: 'min',
                  value: 'min',
                },
                {
                  title: 'max',
                  value: 'max',
                },
              ],
            },
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否触发表单验证',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'inputmode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'inputmode',
            'en-US': 'inputmode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input inputmode 属性',
            'en-US': 'same as inputmode in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'align',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '内部输入文本对齐',
            'en-US': 'align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '内部输入文本对齐',
            'en-US': 'alignment for the inner input text',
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
        defaultValue: 'center',
      },
      {
        name: 'disabledScientific',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用科学计数法的输入',
            'en-US': 'disabledScientific',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用科学计数法的输入（例如输入 &#39;e&#39;）',
            'en-US': "disables input of scientific notation (e.g. 'e')",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'same as tabindex in native input',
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
        defaultValue: '0',
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定输入值的格式',
            'en-US': 'formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定输入值的格式',
            'en-US': 'specifies the format of the value presented in the input',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'parser',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定从格式化输入中提取的值',
            'en-US': 'parser',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定从格式化输入中提取的值',
            'en-US': 'specifies the value extracted from the formatted input',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'decrease-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框按钮减少图标',
            'en-US': 'decrease-icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义输入框按钮减少图标',
            'en-US': 'custom input box button decrease icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
      {
        name: 'increase-icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义输入框按钮增加图标',
            'en-US': 'increase-icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义输入框按钮增加图标',
            'en-US': 'custom input box button increase icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
      {
        name: 'prefix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框头部内容',
            'en-US': 'Content as Input prefix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框头部内容',
            'en-US': 'content as Input prefix',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
      },
      {
        name: 'suffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尾部内容',
            'en-US': 'Content as Input suffix',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尾部内容',
            'en-US': 'content as Input suffix',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
            },
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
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
            'zh-CN': '绑定值被改变时触发',
            'en-US': 'triggers when the value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the value changes\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '在组件 Input 失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '在组件 Input 获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', ...args)\n}",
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
        'zh-CN': '数字输入框',
        'en-US': 'Input',
      },
      screenshot: './screenshots/input-number.webp',
      schema: {
        componentName: 'ElInputNumber',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
