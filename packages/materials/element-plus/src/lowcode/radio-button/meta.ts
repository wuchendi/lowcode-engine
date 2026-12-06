import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (radio); see https://element-plus.org/zh-CN/component/radio.html
const meta = {
  componentName: 'ElRadioButton',
  title: {
    type: 'i18n',
    'zh-CN': '单选框 RadioButton',
    'en-US': 'Radio RadioButton',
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
  docUrl: 'https://element-plus.org/zh-CN/component/radio.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'value',
            'en-US': 'The value of Radio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'the value of Radio',
            'en-US': 'the value of Radio',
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
            'zh-CN': 'label',
            'en-US': 'The label of Radio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '单选框的 label 如果没有 value， label则作为value使用',
            'en-US':
              "the label of Radio. If there's no value, label will act as value",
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
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用单选框',
            'en-US': 'Whether Radio is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用单选框',
            'en-US': 'whether Radio is disabled',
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
        parentWhitelist: ['ElRadio', 'ElRadioGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '单选框 RadioButton',
        'en-US': 'Radio RadioButton',
      },
      screenshot: './screenshots/radio-button.webp',
      schema: {
        componentName: 'ElRadioButton',
        props: {},
        children: '单选框',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
