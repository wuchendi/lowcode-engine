import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input); see https://ant.design/components/input-cn
const meta = {
  componentName: 'Input.OTP',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 OTP',
    'en-US': 'Input OTP',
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
  docUrl: 'https://ant.design/components/input-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoComplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'autoComplete',
            'en-US': 'autoComplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '输入元素的 autocomplete 属性，例如 one-time-code 可用于 OTP 自动填充',
            'en-US':
              'The autocomplete attribute for input elements, e.g. one-time-code for OTP autofill',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'Default value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认值',
            'en-US': 'Default value',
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
            'zh-CN': '是否禁用',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether the input is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '格式化展示',
            'en-US': 'Format display',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '格式化展示，留空字段会被   填充',
            'en-US': 'Format display, blank fields will be filled with  ',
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
        name: 'separator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分隔符',
            'en-US': 'separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分隔符，在指定索引的输入框后渲染分隔符',
            'en-US':
              'render the separator after the input box of the specified index',
          },
        },
        setter: [
          {
            componentName: 'NumberSetter',
          },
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
      {
        name: 'mask',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义展示',
            'en-US': 'Custom display',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义展示，和 formatter 的区别是不会修改原始值',
            'en-US': 'Custom display, the original value will not be modified',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'length',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入元素数量',
            'en-US': 'length',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入元素数量',
            'en-US': 'The number of input elements',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 6,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '校验状态',
            'en-US': 'Validation status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置校验状态',
            'en-US': 'Set validation status',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'warning',
                value: 'warning',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框大小',
            'en-US': 'The size of the input box',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'large',
                value: 'large',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'medium',
      },
      {
        name: 'variant',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '形态变体',
            'en-US': 'Variants of Input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'outlined',
                value: 'outlined',
              },
              {
                title: 'borderless',
                value: 'borderless',
              },
              {
                title: 'filled',
                value: 'filled',
              },
              {
                title: 'underlined',
                value: 'underlined',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'outlined',
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框内容',
            'en-US': 'The input content value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框内容',
            'en-US': 'The input content value',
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
            'zh-CN': '当输入框内容全部填充时触发回调',
            'en-US': 'Trigger when all the fields are filled',
          },
          template:
            "onChange(...args) {\n  // Trigger when all the fields are filled\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '输入值变化时触发的回调',
            'en-US': 'Trigger when the input value changes',
          },
          template:
            "onInput(...args) {\n  // Trigger when the input value changes\n  console.log('onInput', ...args)\n}",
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
        'zh-CN': '输入框 OTP',
        'en-US': 'Input OTP',
      },
      screenshot: './screenshots/input-otp.webp',
      schema: {
        componentName: 'Input.OTP',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
