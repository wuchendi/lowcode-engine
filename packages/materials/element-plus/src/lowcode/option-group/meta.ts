import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (select); see https://element-plus.org/zh-CN/component/select.html
const meta = {
  componentName: 'ElOptionGroup',
  title: {
    type: 'i18n',
    'zh-CN': '选择器 OptionGroup',
    'en-US': 'Select OptionGroup',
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
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '分组的名称',
            'en-US': 'Name of the group',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '分组的名称',
            'en-US': 'name of the group',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否将该分组下所有选项置为禁用',
            'en-US': 'whether to disable all options in this group',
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
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '选择器 OptionGroup',
        'en-US': 'Select OptionGroup',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'ElOptionGroup',
        props: {},
        children: '选择器',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
