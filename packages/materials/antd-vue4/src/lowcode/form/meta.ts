import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (form); see https://antdv.com/components/form-cn
const meta = {
  componentName: 'AForm',
  title: {
    type: 'i18n',
    'zh-CN': '表单',
    'en-US': 'Form',
  },
  description: {
    type: 'i18n',
    'zh-CN': '高性能表单控件，自带数据域管理。包含数据录入、校验以及对应样式。',
    'en-US':
      'High performance Form component with data scope management. Including data collection, verification, and styles.',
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
  docUrl: 'https://antdv.com/components/form-cn',
  devMode: 'proCode',
  configure: {
    props: [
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
            'zh-CN':
              '配置 Form.Item 的 colon 的默认值 (只有在属性 layout 为 horizontal 时有效)',
            'en-US':
              'change default props colon value of Form.Item (only effective when prop layout is horizontal)',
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
            'zh-CN': '表单组件禁用',
            'en-US': 'Form component disable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置表单组件禁用，仅对 antdv 组件有效',
            'en-US':
              'Set form component disable, only available for antdv components',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'hideRequiredMark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '隐藏所有表单项的必选标记',
            'en-US': 'hideRequiredMark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '隐藏所有表单项的必选标记',
            'en-US': 'Hide required mark of all form items',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'labelAlign',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelAlign',
            'en-US': 'labelAlign',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'label 标签的文本对齐方式',
            'en-US': 'text align of label of all items',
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
              'The layout of label. You can set span offset to something like {span: 3, offset: 12} or sm: {span: 3, offset: 12} same as with ',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'labelWrap',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'labelWrap',
            'en-US': 'labelWrap',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'label 标签的文本换行方式',
            'en-US': 'whether label can be wrap',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'layout',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单布局',
            'en-US': 'Define form layout',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单布局',
            'en-US': 'Define form layout',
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
              {
                title: 'inline',
                value: 'inline',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'horizontal',
      },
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
            'en-US': 'data of form component',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单名称',
            'en-US': 'Form name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单名称，会作为表单字段 id 前缀使用',
            'en-US': 'Form name. Will be the prefix of Field id',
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
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'scrollToFirstError',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'scrollToFirstError',
            'en-US': 'scrollToFirstError',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '提交失败自动滚动到第一个错误字段',
            'en-US': 'Auto scroll to first failed field when submit',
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
              'whether to trigger validation when the rules prop is changed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'validateTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '统一设置字段校验规则',
            'en-US': 'Config field validate trigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '统一设置字段校验规则',
            'en-US': 'Config field validate trigger',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'change',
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
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '最大长度',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最大长度',
            'en-US': 'validate a max length of a field',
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
            'zh-CN': '最小长度',
            'en-US': 'min',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '最小长度',
            'en-US': 'validate a min length of a field',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onFinish',
          description: {
            type: 'i18n',
            'zh-CN': '提交表单且数据验证成功后回调事件',
            'en-US':
              'Trigger after submitting the form and verifying data successfully',
          },
          template:
            "onFinish(extParams) {\n  // Trigger after submitting the form and verifying data successfully\n  console.log('onFinish', extParams)\n}",
        },
        {
          name: 'onFinishFailed',
          description: {
            type: 'i18n',
            'zh-CN': '提交表单且数据验证失败后回调事件',
            'en-US':
              'Trigger after submitting the form and verifying data failed',
          },
          template:
            "onFinishFailed(extParams) {\n  // Trigger after submitting the form and verifying data failed\n  console.log('onFinishFailed', extParams)\n}",
        },
        {
          name: 'onSubmit',
          description: {
            type: 'i18n',
            'zh-CN': '数据验证成功后回调事件',
            'en-US':
              'Defines a function will be called if form data validation is successful.',
          },
          template:
            "onSubmit(extParams) {\n  // Defines a function will be called if form data validation is successful.\n  console.log('onSubmit', extParams)\n}",
        },
        {
          name: 'onValidate',
          description: {
            type: 'i18n',
            'zh-CN': '任一表单项被校验后触发',
            'en-US': 'triggers after a form item is validated',
          },
          template:
            "onValidate(extParams) {\n  // triggers after a form item is validated\n  console.log('onValidate', extParams)\n}",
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
        'zh-CN': '表单',
        'en-US': 'Form',
      },
      screenshot: './screenshots/form.webp',
      schema: {
        componentName: 'AForm',
        props: {},
        children: [
          {
            componentName: 'AFormItem',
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
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
