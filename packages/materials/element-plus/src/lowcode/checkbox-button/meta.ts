import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (checkbox); see https://element-plus.org/zh-CN/component/checkbox.html
const meta = {
  componentName: 'ElCheckboxButton',
  title: {
    type: 'i18n',
    'zh-CN': '多选框 CheckboxButton',
    'en-US': 'Checkbox CheckboxButton',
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
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'value',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'value of the checkbox when used inside a checkbox-group',
            'en-US': 'value of the checkbox when used inside a checkbox-group',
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
              "label of the checkbox when used inside a checkbox-group. If there's no value, label will act as value",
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
            'zh-CN': "value of the checkbox if it's checked",
            'en-US': "value of the checkbox if it's checked",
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
            'zh-CN': "value of the checkbox if it's not checked",
            'en-US': "value of the checkbox if it's not checked",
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
            'en-US': 'whether the checkbox is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'en-US': 'if the checkbox is checked',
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
          name: 'onClick',
          description: {
            type: 'i18n',
            'zh-CN': '点击时触发',
            'en-US': 'Triggered on click',
          },
          template:
            "onClick(event, extParams) {\n  console.log('onClick', event)\n}",
        },
      ],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ElCheckbox', 'ElCheckboxGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '多选框 CheckboxButton',
        'en-US': 'Checkbox CheckboxButton',
      },
      screenshot: './screenshots/checkbox-button.webp',
      schema: {
        componentName: 'ElCheckboxButton',
        props: {},
        children: '多选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
