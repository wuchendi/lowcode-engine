import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (form); see https://element-plus.org/zh-CN/component/form.html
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
  docUrl: 'https://element-plus.org/zh-CN/component/form.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'prop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'model 的键名',
            'en-US': 'A key of model',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'model 的键名。它可以是属性的路径（如 a.b.0 或 [&#39;a&#39;, &#39;b&#39;, &#39;0&#39;]）。在使用了 validate、resetFields 的方法时，该属性是必填的。',
            'en-US':
              "A key of model. It could be a path of the property (e.g a.b.0 or ['a', 'b', '0']). In the use of validate and resetFields method, the attribute is required.",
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
            'en-US': 'Label text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签文本',
            'en-US': 'Label text.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'labelPosition',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '表单域标签的位置',
            'en-US': 'Position of item label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单域标签的位置，当设置为 left 或 right 时，则也需要设置 label-width 属性默认会继承 Form的label-position',
            'en-US':
              "Position of item label. If set to 'left' or 'right', label-width prop is also required. Default extend label-position of form.",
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
      },
      {
        name: 'labelWidth',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标签宽度',
            'en-US': 'Width of label',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标签宽度，例如 &#39;50px&#39;。可以使用 auto。',
            'en-US': "Width of label, e.g. '50px'. 'auto' is supported.",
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
        name: 'required',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为必填项',
            'en-US': 'required',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为必填项，如不设置，则会根据校验规则确认',
            'en-US':
              'Whether the field is required or not, will be determined by validation rules if omitted.',
          },
        },
        setter: 'BoolSetter',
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
            'zh-CN':
              '表单验证规则, 具体配置见下表, 更多内容可以参考async-validator',
            'en-US':
              'Validation rules of form, see the following table, more advanced usage at async-validator.',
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
            'zh-CN': '表单域验证错误时的提示信息',
            'en-US': 'Field error message',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '表单域验证错误时的提示信息。设置该值会导致表单验证状态变为 error，并显示该错误信息。',
            'en-US':
              'Field error message, set its value and the field will validate error and show this message immediately.',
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
            'zh-CN': '是否在行内显示校验信息',
            'en-US': 'Inline style validate message',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在行内显示校验信息',
            'en-US': 'Inline style validate message.',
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
            'zh-CN': 'size',
            'en-US': 'size',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '用于控制该表单域下组件的默认尺寸',
            'en-US': 'Control the size of components in this form-item.',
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
        name: 'for',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '和原生标签相同能力',
            'en-US': 'for',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '和原生标签相同能力',
            'en-US': 'Same as for in native label.',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'validateStatus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'formitem 校验的状态',
            'en-US': 'Validation state of formItem',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'formitem 校验的状态',
            'en-US': 'Validation state of formItem.',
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
                title: 'validating',
                value: 'validating',
              },
              {
                title: 'success',
                value: 'success',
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
