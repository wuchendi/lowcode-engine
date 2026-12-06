import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (input); see https://element.eleme.cn/#/zh-CN/component/input
const meta = {
  componentName: 'ElInput',
  title: {
    type: 'i18n',
    'zh-CN': '输入框',
    'en-US': 'Input',
  },
  description: {
    type: 'i18n',
    'zh-CN': '通过鼠标或键盘输入字符',
    'en-US': 'Input data using mouse or keyboard.',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/input',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'Type of input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '类型',
            'en-US': 'type of input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'text',
      },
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
        name: 'maxlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'maxlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，最大输入长度',
            'en-US': 'same as maxlength in native input',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'minlength',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'minlength',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，最小输入长度',
            'en-US': 'same as minlength in native input',
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
      },
      {
        name: 'showWordLimit',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示输入字数统计',
            'en-US': 'showWordLimit',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '是否显示输入字数统计，只在 type = "text" 或 type = "textarea" 时有效',
            'en-US':
              "whether show word count，only works when type is 'text' or 'textarea'",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'Placeholder of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框占位文本',
            'en-US': 'placeholder of Input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否可清空',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可清空',
            'en-US': 'whether to show clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showPassword',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示切换密码图标',
            'en-US': 'showPassword',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示切换密码图标',
            'en-US': 'whether to show toggleable password input',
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
            'zh-CN': '禁用',
            'en-US': 'Whether Input is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether Input is disabled',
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
            'zh-CN': '输入框尺寸',
            'en-US': 'Size of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尺寸，只在 type!="textarea" 时有效',
            'en-US': "size of Input, works when type is not 'textarea'",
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
        name: 'prefixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框头部图标',
            'en-US': 'Prefix icon class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框头部图标',
            'en-US': 'prefix icon class',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'suffixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尾部图标',
            'en-US': 'Suffix icon class',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尾部图标',
            'en-US': 'suffix icon class',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element',
            },
          },
          {
            componentName: 'StringSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'rows',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框行数',
            'en-US': 'rows',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框行数，只对 type="textarea" 有效',
            'en-US':
              "number of rows of textarea, only works when type is 'textarea'",
          },
        },
        setter: 'NumberSetter',
        supportVariable: true,
        defaultValue: 2,
      },
      {
        name: 'autosize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自适应内容高度',
            'en-US': 'autosize',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自适应内容高度，只对 type="textarea" 有效，可传入对象，如，{ minRows: 2, maxRows: 6 }',
            'en-US':
              "whether textarea has an adaptive height, only works when type is 'textarea'. Can accept an object, e.g. { minRows: 2, maxRows: 6 }",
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
        defaultValue: false,
      },
      {
        name: 'autocomplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'autocomplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，自动补全',
            'en-US': 'same as autocomplete in native input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'on',
                value: 'on',
              },
              {
                title: 'off',
                value: 'off',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'off',
      },
      {
        name: 'autoComplete',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下个主版本弃用',
            'en-US': 'autoComplete',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下个主版本弃用',
            'en-US': '@DEPRECATED in next major version',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'on',
                value: 'on',
              },
              {
                title: 'off',
                value: 'off',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'off',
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
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，是否只读',
            'en-US': 'same as readonly in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'max',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'max',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，设置最大值',
            'en-US': 'same as max in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'min',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'min',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，设置最小值',
            'en-US': 'same as min in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'step',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'step',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，设置输入字段的合法数字间隔',
            'en-US': 'same as step in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'resize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '控制是否能被用户缩放',
            'en-US': 'Control the resizability',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '控制是否能被用户缩放',
            'en-US': 'control the resizability',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'none',
                value: 'none',
              },
              {
                title: 'both',
                value: 'both',
              },
              {
                title: 'horizontal',
                value: 'horizontal',
              },
              {
                title: 'vertical',
                value: 'vertical',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'autofocus',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'autofocus',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性，自动获取焦点',
            'en-US': 'same as autofocus in native input',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'form',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'form',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生属性',
            'en-US': 'same as form in native input',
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
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的tabindex',
            'en-US': 'Input tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的tabindex',
            'en-US': 'input tabindex',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'validateEvent',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'validateEvent',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入时是否触发表单的校验',
            'en-US': 'whether to trigger form validation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': '输入框头部内容，只对 type="text" 有效',
            'en-US': "content as Input prefix, only works when type is 'text'",
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
            'zh-CN': '输入框尾部内容，只对 type="text" 有效',
            'en-US': "content as Input suffix, only works when type is 'text'",
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'prepend',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框前置内容',
            'en-US': 'prepend',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框前置内容，只对 type="text" 有效',
            'en-US':
              "content to prepend before Input, only works when type is 'text'",
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'append',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框后置内容',
            'en-US': 'append',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框后置内容，只对 type="text" 有效',
            'en-US':
              "content to append after Input, only works when type is 'text'",
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 失去焦点时触发',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', extParams)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 获得焦点时触发',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '仅在输入框失去焦点或用户按下回车时触发',
            'en-US':
              'triggers only when the input box loses focus or the user presses Enter',
          },
          template:
            "onChange(extParams) {\n  // triggers only when the input box loses focus or the user presses Enter\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onInput',
          description: {
            type: 'i18n',
            'zh-CN': '在 Input 值改变时触发',
            'en-US': 'triggers when the Input value change',
          },
          template:
            "onInput(extParams) {\n  // triggers when the Input value change\n  console.log('onInput', extParams)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': '在点击由 clearable 属性生成的清空按钮时触发',
            'en-US':
              'triggers when the Input is cleared by clicking the clear button',
          },
          template:
            "onClear(extParams) {\n  // triggers when the Input is cleared by clicking the clear button\n  console.log('onClear', extParams)\n}",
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
        'zh-CN': '输入框',
        'en-US': 'Input',
      },
      screenshot: './screenshots/input.webp',
      schema: {
        componentName: 'ElInput',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
