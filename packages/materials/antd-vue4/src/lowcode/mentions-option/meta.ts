import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (mentions); see https://antdv.com/components/mentions-cn
const meta = {
  componentName: 'AMentionsOption',
  title: {
    type: 'i18n',
    'zh-CN': '提及 MentionsOption',
    'en-US': 'Mentions MentionsOption',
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
  docUrl: 'https://antdv.com/components/mentions-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'value',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择时填充的值',
            'en-US': 'Value of suggestion',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择时填充的值',
            'en-US':
              'value of suggestion, the value will insert into input filed while selected',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'number',
      },
      {
        name: 'label',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项的标题',
            'en-US': 'Title of the option',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项的标题',
            'en-US': 'Title of the option',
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
            'zh-CN': '是否可选',
            'en-US': 'disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否可选',
            'en-US': 'Optional',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'payload',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '其它数据',
            'en-US': 'Other data',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '其它数据',
            'en-US': 'other data',
          },
        },
        setter: 'JsonSetter',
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
        parentWhitelist: ['AMentions'],
      },
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '提及 MentionsOption',
        'en-US': 'Mentions MentionsOption',
      },
      screenshot: './screenshots/fallback.svg',
      schema: {
        componentName: 'AMentionsOption',
        props: {
          value: 'option',
        },
        children: '选项',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
