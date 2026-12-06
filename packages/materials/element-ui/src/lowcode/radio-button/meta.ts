import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (radio); see https://element.eleme.cn/#/zh-CN/component/radio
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/radio',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'Radio 的 value',
            'en-US': 'The value of Radio',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'Radio 的 value',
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
        ],
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Whether Radio is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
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
