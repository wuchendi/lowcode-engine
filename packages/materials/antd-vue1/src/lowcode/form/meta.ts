import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (form); see https://1x.antdv.com/components/form-cn/
const meta = {
  componentName: 'AForm',
  title: {
    type: 'i18n',
    'zh-CN': '表单',
    'en-US': 'Form',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '具有数据收集、校验和提交功能的表单，包含复选框、单选框、输入框、下拉选择框等元素。',
    'en-US':
      'Form is used to collect, validate, and submit the user input, usually contains various form items including checkbox, radio, input, select, and etc.',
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
  docUrl: 'https://1x.antdv.com/components/form-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'form',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '经 Form.create',
            'en-US': 'Decorated by Form',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '经 Form.create() 包装过的组件会自带 this.form 属性，如果使用 template 语法，可以使用 this.$form.createForm(this, options)',
            'en-US':
              'Decorated by Form.create() will be automatically set this.form property, so just pass to form. If you use the template syntax, you can use this.$form.createForm(this, options)',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
        name: 'selfUpdate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义字段更新逻辑',
            'en-US': 'selfUpdate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义字段更新逻辑，说明见下，需 1.3.17 版本以上',
            'en-US': 'selfUpdate',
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
