import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (input-number); see https://element.eleme.cn/#/zh-CN/component/input-number
const meta = {
  componentName: 'ElInputNumber',
  title: {
    type: 'i18n',
    'zh-CN': '计数器',
    'en-US': 'InputNumber',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/input-number',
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
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 0,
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
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用计数器',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用计数器',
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
            'zh-CN': '原生属性',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'same as name in native input',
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
            'zh-CN': '输入框关联的label文字',
            'en-US': 'Label text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框关联的label文字',
            'en-US': 'label text',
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
            'en-US': 'Placeholder in input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框默认 placeholder',
            'en-US': 'placeholder in input',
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
            'zh-CN': '绑定值被改变时触发',
            'en-US': 'triggers when the value changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when the value changes\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '在组件 Input 失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '在组件 Input 获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', extParams)\n}",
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
        'zh-CN': '计数器',
        'en-US': 'InputNumber',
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
