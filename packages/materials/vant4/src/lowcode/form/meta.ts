import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (form); see https://vant-ui.github.io/vant/#/zh-CN/form
const meta = {
  componentName: 'VanForm',
  title: {
    type: 'i18n',
    'zh-CN': '表单',
    'en-US': 'Form',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '用于数据录入、校验，支持输入框、单选框、复选框、文件上传等类型，需要与 Field 输入框 组件搭配使用。',
    'en-US':
      'Used for data entry and verification, and supports input boxes, radio buttons, check boxes, file uploads and other types. Should be used with Field component.',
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
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/form',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'labelWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单项 label 宽度',
            'en-US': 'Field label width',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单项 label 宽度，默认单位为px',
            'en-US': 'Field label width',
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
            'zh-CN': '表单项 label 对齐方式',
            'en-US': 'Field label align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '表单项 label 对齐方式，可选值为 center right top',
            'en-US': 'Field label align, can be set to center right top',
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
              {
                title: 'top',
                value: 'top',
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
            'en-US': 'Field input align',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框对齐方式，可选值为 center right',
            'en-US': 'Field input align, can be set to center right',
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
        name: 'validateTrigger',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单校验触发时机',
            'en-US': 'validateTrigger',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单校验触发时机，可选值为 onChange、onSubmit，支持通过数组同时设置多个值，具体用法见下方表格',
            'en-US':
              'When to validate the form, can be set to onChange、onSubmit, supports using array to set multiple values',
          },
        },
        setter: [
          {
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
              ],
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'onBlur',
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用表单中的所有输入框',
            'en-US': 'Whether to disable form',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用表单中的所有输入框',
            'en-US': 'Whether to disable form',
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
            'zh-CN': 'readonly',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将表单中的所有输入框设置为只读状态',
            'en-US': 'Whether to be readonly',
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
      },
      {
        name: 'validateFirst',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'validateFirst',
            'en-US': 'validateFirst',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在某一项校验不通过时停止校验',
            'en-US': 'Whether to stop the validation when a rule fails',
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
            'zh-CN': 'scrollToError',
            'en-US': 'scrollToError',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在提交表单且校验不通过时滚动至错误的表单项',
            'en-US':
              'Whether to scroll to the error field when validation failed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'scrollToErrorPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '滚动至错误的表单项时的位置',
            'en-US': 'scrollToErrorPosition',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '滚动至错误的表单项时的位置，可选值为 center | end | nearest | start',
            'en-US':
              'The position when scrolling to the wrong form item, can be set to center | end | nearest | start',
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
                title: 'end',
                value: 'end',
              },
              {
                title: 'nearest',
                value: 'nearest',
              },
              {
                title: 'start',
                value: 'start',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'showError',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在校验不通过时标红输入框',
            'en-US': 'showError',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在校验不通过时标红输入框',
            'en-US': 'Whether to highlight input when validation failed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showErrorMessage',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showErrorMessage',
            'en-US': 'showErrorMessage',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在校验不通过时在输入框下方展示错误提示',
            'en-US': 'Whether to show error message when validation failed',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'submitOnEnter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在按下回车键时提交表单',
            'en-US': 'submitOnEnter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在按下回车键时提交表单',
            'en-US': 'Whether to submit form on enter',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': '提交表单且验证通过后触发',
            'en-US': 'Emitted after submitting the form and validation passed',
          },
          template:
            "onSubmit(extParams) {\n  // Emitted after submitting the form and validation passed\n  console.log('onSubmit', extParams)\n}",
        },
        {
          name: 'onFailed',
          description: {
            type: 'i18n',
            'zh-CN': '提交表单且验证不通过后触发',
            'en-US': 'Emitted after submitting the form and validation failed',
          },
          template:
            "onFailed(extParams) {\n  // Emitted after submitting the form and validation failed\n  console.log('onFailed', extParams)\n}",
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
        componentName: 'VanForm',
        children: [
          {
            componentName: 'VanField',
            props: {
              label: '名称',
              placeholder: '请输入',
            },
          },
        ],
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
