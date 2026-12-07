import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (form); see https://element.eleme.cn/#/zh-CN/component/form
const meta = {
  componentName: 'ElFormItem',
  title: {
    type: 'i18n',
    'zh-CN': '表单 FormItem',
    'en-US': 'Form FormItem',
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
        name: 'prop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单域 model 字段',
            'en-US': 'A key of model',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单域 model 字段，在使用 validate、resetFields 方法的情况下，该属性是必填的',
            'en-US':
              'a key of model. In the use of validate and resetFields method, the attribute is required',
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
            'zh-CN': '标签文本',
            'en-US': 'Label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签文本',
            'en-US': 'label',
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
            'zh-CN': '表单域标签的的宽度',
            'en-US': 'Width of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "表单域标签的的宽度，例如 '50px'。支持 auto。",
            'en-US': "width of label, e.g. '50px'. Width auto is supported.",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'required',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否必填',
            'en-US': 'required',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否必填，如不设置，则会根据校验规则自动生成',
            'en-US':
              'whether the field is required or not, will be determined by validation rules if omitted',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'error',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单域验证错误信息',
            'en-US': 'Field error message',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单域验证错误信息, 设置该值会使表单验证状态变为error，并显示该错误信息',
            'en-US':
              'field error message, set its value and the field will validate error and show this message immediately',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '以行内形式展示校验信息',
            'en-US': 'Inline style validate message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '以行内形式展示校验信息',
            'en-US': 'inline style validate message',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '用于控制该表单域下组件的尺寸',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于控制该表单域下组件的尺寸',
            'en-US': 'control the size of components in this form-item',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ElForm'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '表单 FormItem',
        'en-US': 'Form FormItem',
      },
      screenshot: './screenshots/form-item.webp',
      schema: {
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
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
