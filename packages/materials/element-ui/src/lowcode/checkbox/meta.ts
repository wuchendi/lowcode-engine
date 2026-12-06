import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (checkbox); see https://element.eleme.cn/#/zh-CN/component/checkbox
const meta = {
  componentName: 'ElCheckbox',
  title: {
    type: 'i18n',
    'zh-CN': '多选框',
    'en-US': 'Checkbox',
  },
  description: {
    type: 'i18n',
    'zh-CN': '一组备选项中进行多选',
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/checkbox',
  devMode: 'proCode',
  configure: {
    props: [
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
          {
            componentName: 'BoolSetter',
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
              '选中状态的值（只有在checkbox-group或者绑定对象类型为array时有效）',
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
        ],
        supportVariable: true,
      },
      {
        name: 'trueLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中时的值',
            'en-US': 'trueLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中时的值',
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
        name: 'falseLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '没有选中时的值',
            'en-US': 'falseLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '没有选中时的值',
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
            'zh-CN': 'Checkbox 的尺寸，仅在 border 为真时有效',
            'en-US': 'size of the Checkbox, only works when border is true',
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
            'zh-CN': 'indeterminate',
            'en-US': 'indeterminate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置 indeterminate 状态，只负责样式控制',
            'en-US': 'same as indeterminate in native checkbox',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当绑定值变化时触发的事件',
            'en-US': 'triggers when the binding value changes',
          },
          template:
            "onChange(extParams) {\n  // triggers when the binding value changes\n  console.log('onChange', extParams)\n}",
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
