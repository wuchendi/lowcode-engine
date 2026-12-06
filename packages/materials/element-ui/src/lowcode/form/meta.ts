import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (form); see https://element.eleme.cn/#/zh-CN/component/form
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
      '由输入框、选择器、单选框、多选框等控件组成，用以收集、校验、提交数据',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/form',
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
            'en-US': 'data of form component',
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
            'en-US': 'validation rules of form',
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
            'en-US': 'whether the form is inline',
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
              '表单域标签的位置，如果值为 left 或者 right 时，则需要设置 label-width',
            'en-US':
              "position of label. If set to 'left' or 'right', label-width prop is also required",
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'left',
                value: 'left',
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
            'zh-CN': '表单域标签的宽度',
            'en-US': 'Width of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "表单域标签的宽度，例如 '50px'。作为 Form 直接子元素的 form-item 会继承该值。支持 auto。",
            'en-US':
              "width of label, e.g. '50px'. All its direct child form items will inherit this value. Width auto is supported.",
          },
        },
        setter: 'StringSetter',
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
            'en-US': 'suffix of the label',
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
            'zh-CN': '是否隐藏必填字段的标签旁边的红色星号',
            'en-US':
              'whether to hide a red asterisk (star) next to the required field label.',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'whether to show the error message',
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
              'whether to display the error message inline with the form item',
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
              'whether to display an icon indicating the validation result',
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
            'en-US': 'control the size of components in this form',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'medium',
                value: 'medium',
              },
              {
                title: 'small',
                value: 'small',
              },
              {
                title: 'mini',
                value: 'mini',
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
              '是否禁用该表单内的所有组件。若设置为 true，则表单内组件上的 disabled 属性不再生效',
            'en-US':
              "whether to disabled all components in this form. If set to true, it cannot be overridden by its inner components' disabled prop",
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
