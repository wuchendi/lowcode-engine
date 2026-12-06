import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (input); see https://1x.antdv.com/components/input-cn/
const meta = {
  componentName: 'AInputTextArea',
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
  docUrl: 'https://1x.antdv.com/components/input-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'autosize',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自适应内容高度',
            'en-US': 'Height autosize feature',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自适应内容高度，可设置为 true|false 或对象：{ minRows: 2, maxRows: 6 }',
            'en-US':
              'Height autosize feature, can be set to true|false or an object { minRows: 2, maxRows: 6 }',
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
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框默认内容',
            'en-US': 'The initial input content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框默认内容',
            'en-US': 'The initial input content',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框内容',
            'en-US': 'The input content value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框内容',
            'en-US': 'The input content value',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'allowClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可以点击清除图标删除内容',
            'en-US': 'allowClear',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可以点击清除图标删除内容',
            'en-US': 'allow to remove input content with clear icon',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onPressEnter',
          description: {
            type: 'i18n',
            'zh-CN': '按下回车的回调',
            'en-US':
              'The callback function that is triggered when Enter key is pressed.',
          },
          template:
            "onPressEnter(extParams) {\n  // The callback function that is triggered when Enter key is pressed.\n  console.log('onPressEnter', extParams)\n}",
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
        'zh-CN': '输入框 TextArea',
        'en-US': 'Input TextArea',
      },
      screenshot: './screenshots/input-text-area.webp',
      schema: {
        componentName: 'AInputTextArea',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
