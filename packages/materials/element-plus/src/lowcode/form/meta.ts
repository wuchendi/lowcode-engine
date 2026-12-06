import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (form); see https://element-plus.org/zh-CN/component/form.html
const meta = {
  componentName: 'ElForm',
  title: {
    type: 'i18n',
    'zh-CN': '表单',
    'en-US': 'Form',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '表单包含 input、radio、select、checkbox 等需要用户输入的组件。使用表单，您可以收集、验证和提交数据。',
    'en-US':
      'Form consists of input, radio, select, checkbox and so on. With form, you can collect, verify and submit data.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/form.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单数据对象',
            'en-US': 'Data of form component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单数据对象',
            'en-US': 'Data of form component.',
          },
        },
        setter: 'JsonSetter',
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
            'en-US': 'Validation rules of form.',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'inline',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '行内表单模式',
            'en-US': 'inline',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '行内表单模式',
            'en-US': 'Whether the form is inline.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单域标签的位置',
            'en-US': 'Position of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单域标签的位置，当设置为 left 或 right 时，则也需要设置 label-width 属性',
            'en-US':
              "Position of label. If set to 'left' or 'right', label-width prop is also required.",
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
              {
                title: 'top',
                value: 'top',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'right',
      },
      {
        name: 'labelWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签的长度',
            'en-US': 'Width of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '标签的长度，例如 &#39;50px&#39;。作为 Form 直接子元素的 form-item 会继承该值。可以使用 auto。',
            'en-US':
              "Width of label, e.g. '50px'. All its direct child form items will inherit this value. auto is supported.",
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
        name: 'labelSuffix',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单域标签的后缀',
            'en-US': 'Suffix of the label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单域标签的后缀',
            'en-US': 'Suffix of the label.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'hideRequiredAsterisk',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'hideRequiredAsterisk',
            'en-US': 'hideRequiredAsterisk',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否隐藏必填字段标签旁边的红色星号。',
            'en-US':
              'Whether to hide required fields should have a red asterisk (star) beside their labels.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'requireAsteriskPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '星号的位置',
            'en-US': 'Position of asterisk',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '星号的位置。',
            'en-US': 'Position of asterisk.',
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
        defaultValue: 'left',
      },
      {
        name: 'showMessage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示校验错误信息',
            'en-US': 'showMessage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示校验错误信息',
            'en-US': 'Whether to show the error message.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'inlineMessage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否以行内形式展示校验信息',
            'en-US': 'inlineMessage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否以行内形式展示校验信息',
            'en-US':
              'Whether to display the error message inline with the form item.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'statusIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'statusIcon',
            'en-US': 'statusIcon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在输入框中显示校验结果反馈图标',
            'en-US':
              'Whether to display an icon indicating the validation result.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'validateOnRuleChange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'validateOnRuleChange',
            'en-US': 'validateOnRuleChange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在 rules 属性改变后立即触发一次验证',
            'en-US':
              'Whether to trigger validation when the rules prop is changed.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于控制该表单内组件的尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于控制该表单内组件的尺寸',
            'en-US': 'Control the size of components in this form.',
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
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用该表单内的所有组件',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否禁用该表单内的所有组件。在 2.12.0 以前，如果设置为 true，它将覆盖内部组件的 disabled 属性。在 2.12.0 之后，内部组件的配置优先。',
            'en-US':
              'Whether to disable all components in this form. Before ^(2.12.0), if set to true, it will override the disabled prop of the inner component. After ^(2.12.0), the configuration of the internal components takes precedence.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'scrollToError',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当校验失败时',
            'en-US': 'When validation fails',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当校验失败时，滚动到第一个错误表单项',
            'en-US':
              'When validation fails, scroll to the first error form entry.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'scrollIntoViewOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'scrollIntoViewOptions',
            'en-US': 'When validation fails',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'When validation fails, it scrolls to the first error item based on the scrollIntoView option. scrollIntoView.',
            'en-US':
              'When validation fails, it scrolls to the first error item based on the scrollIntoView option. scrollIntoView.',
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
        defaultValue: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onValidate',
          description: {
            type: 'i18n',
            'zh-CN': '任一表单项被校验后触发',
            'en-US': 'triggers after a form item is validated',
          },
          template:
            "onValidate(...args, extParams) {\n  // triggers after a form item is validated\n  console.log('onValidate', ...args)\n}",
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
        'zh-CN': '表单',
        'en-US': 'Form',
      },
      screenshot: './screenshots/form.webp',
      schema: {
        componentName: 'ElForm',
        props: {
          labelWidth: '80px',
        },
        children: [
          {
            componentName: 'ElFormItem',
            props: {
              label: '名称',
            },
            children: [
              {
                componentName: 'ElInput',
                props: {},
              },
            ],
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
