import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (select); see https://1x.antdv.com/components/select-cn/
const meta = {
  componentName: 'ASelectOption',
  title: {
    type: 'i18n',
    'zh-CN': '选择器 Option',
    'en-US': 'Select Option',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据录入',
    'en-US': 'Data Entry',
  },
  docUrl: 'https://1x.antdv.com/components/select-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable this option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否禁用',
            'en-US': 'Disable this option',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选中该 Option 后',
            'en-US': 'title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选中该 Option 后，Select 的 title',
            'en-US': 'title of Select after select this Option',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认根据此属性值进行筛选',
            'en-US': 'value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认根据此属性值进行筛选',
            'en-US': 'default to filter with this property',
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
    ],
    supports: {
      style: true,
      className: true,
      events: [],
      loop: true,
      condition: true,
    },
    component: {
      nestingRule: {
        parentWhitelist: ['ASelect', 'ASelectOptGroup'],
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
        componentName: 'ASelectOption',
        props: {
          value: 'option',
        },
        children: '选项',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
