import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (checkbox); see https://element-plus.org/zh-CN/component/checkbox.html
const meta = {
  componentName: 'ElCheckbox',
  title: {
    type: 'i18n',
    'zh-CN': '多选框',
    'en-US': 'Checkbox',
  },
  description: {
    type: 'i18n',
    'zh-CN': '在一组备选项中进行多选。',
    'en-US': 'A group of options for multiple choices.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/checkbox.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中项绑定值',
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
          {
            componentName: 'BoolSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'value',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'value of the Checkbox when used inside a checkbox-group',
            'en-US': 'value of the Checkbox when used inside a checkbox-group',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中状态的值',
            'en-US': 'label',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选中状态的值，只有在绑定对象类型为 array 时有效。如果没有 value， label则作为value使用',
            'en-US':
              "label of the Checkbox when used inside a checkbox-group. If there's no value, label will act as value",
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'trueValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'trueValue',
            'en-US': 'trueValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "value of the Checkbox if it's checked",
            'en-US': "value of the Checkbox if it's checked",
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
        name: 'falseValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'falseValue',
            'en-US': 'falseValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': "value of the Checkbox if it's not checked",
            'en-US': "value of the Checkbox if it's not checked",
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
            'en-US': 'whether the Checkbox is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示边框',
            'en-US': 'whether to add a border around Checkbox',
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
            'zh-CN': 'Checkbox 的尺寸',
            'en-US': 'Size of the Checkbox',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Checkbox 的尺寸',
            'en-US': 'size of the Checkbox',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '原生 name 属性',
            'en-US': "Native 'name' attribute",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '原生 name 属性',
            'en-US': "native 'name' attribute",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'checked',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '当前是否勾选',
            'en-US': 'checked',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '当前是否勾选',
            'en-US': 'if the Checkbox is checked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'indeterminate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不确定状态',
            'en-US': 'Indeterminate state',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置不确定状态，仅负责样式控制',
            'en-US':
              'Set indeterminate state, only responsible for style control',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'Input tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'input tabindex',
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
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'id',
            'en-US': 'Input id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'input id',
            'en-US': 'input id',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaControls',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaControls',
            'en-US': 'Same as aria-controls',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'same as aria-controls, takes effect when indeterminate is true',
            'en-US':
              'same as aria-controls, takes effect when indeterminate is true',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'Native aria-label attribute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'native aria-label attribute',
            'en-US': 'native aria-label attribute',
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
            'zh-CN': '当绑定值变化时触发的事件',
            'en-US': 'triggers when the binding value changes',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when the binding value changes\n  console.log('onChange', ...args)\n}",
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
        'zh-CN': '多选框',
        'en-US': 'Checkbox',
      },
      screenshot: './screenshots/checkbox.webp',
      schema: {
        componentName: 'ElCheckbox',
        props: {},
        children: '多选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
