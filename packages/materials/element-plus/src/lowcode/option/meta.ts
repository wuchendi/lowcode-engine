import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (select); see https://element-plus.org/zh-CN/component/select.html
const meta = {
  componentName: 'ElOption',
  title: {
    type: 'i18n',
    'zh-CN': '选择器 Option',
    'en-US': 'Select Option',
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
  docUrl: 'https://element-plus.org/zh-CN/component/select.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项的值',
            'en-US': 'Value of option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项的值',
            'en-US': 'value of option',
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
            'zh-CN': '选项的标签',
            'en-US': 'Label of option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项的标签，若不设置则默认与value相同',
            'en-US': 'label of option, same as value if omitted',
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
            'zh-CN': '是否禁用该选项',
            'en-US': 'Whether option is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用该选项',
            'en-US': 'whether option is disabled',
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
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      isContainer: true,
      nestingRule: {
        parentWhitelist: ['ElSelect', 'ElOptionGroup'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '选择器 Option',
        'en-US': 'Select Option',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElOption',
        props: {
          label: '选项',
          value: 'option',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
