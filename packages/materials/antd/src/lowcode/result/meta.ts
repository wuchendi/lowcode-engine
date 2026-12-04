import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (result); see https://ant.design/components/result-cn
const meta = {
  componentName: 'Result',
  title: '结果',
  group: 'Ant Design 组件',
  category: '反馈',
  docUrl: 'https://ant.design/components/result-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '操作区',
            'en-US': 'extra',
          },
          tip: '操作区',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 icon',
            'en-US': 'icon',
          },
          tip: '自定义 icon',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'status',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '结果的状态',
            'en-US': 'status',
          },
          tip: '结果的状态，决定图标和颜色',
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'error',
                value: 'error',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: '404',
                value: '404',
              },
              {
                title: '403',
                value: '403',
              },
              {
                title: '500',
                value: '500',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'info',
      },
      {
        name: 'subTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'subTitle 文字',
            'en-US': 'subTitle',
          },
          tip: 'subTitle 文字',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
          },
        ],
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'title 文字',
            'en-US': 'title',
          },
          tip: 'title 文字',
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'SlotSetter',
            initialValue: {
              type: 'JSSlot',
              value: [],
            },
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
    component: {},
  },
  snippets: [
    {
      title: '结果',
      screenshot: './screenshots/result.webp',
      schema: {
        componentName: 'Result',
        props: {
          status: 'success',
          title: '操作成功',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
