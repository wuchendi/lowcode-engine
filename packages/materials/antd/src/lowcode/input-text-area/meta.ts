import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (input); see https://ant.design/components/input-cn
const meta = {
  componentName: 'Input.TextArea',
  title: {
    type: 'i18n',
    'zh-CN': '输入框 TextArea',
    'en-US': 'Input TextArea',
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
  docUrl: 'https://ant.design/components/input-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autoSize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自适应内容高度',
            'en-US': 'Height auto size feature',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自适应内容高度，可设置为 true | false 或对象：{ minRows: 2, maxRows: 6 }',
            'en-US':
              'Height auto size feature, can be set to true | false or an object { minRows: 2, maxRows: 6 }',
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
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placeholder',
            'en-US': 'placeholder',
          },
        },
        setter: 'StringSetter',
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
    component: {},
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '输入框 TextArea',
        'en-US': 'Input TextArea',
      },
      screenshot: './screenshots/input-text-area.webp',
      schema: {
        componentName: 'Input.TextArea',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
