import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (result); see https://antdv.com/components/result-cn
const meta = {
  componentName: 'AResult',
  title: {
    type: 'i18n',
    'zh-CN': '结果',
    'en-US': 'Result',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于反馈一系列操作任务的处理结果。',
    'en-US': 'Used to feed back the results of a series of operational tasks.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '反馈',
    'en-US': 'Feedback',
  },
  docUrl: 'https://antdv.com/components/result-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '操作区',
            'en-US': 'Operating area',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '操作区',
            'en-US': 'operating area',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 icon',
            'en-US': 'Custom back icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 icon',
            'en-US': 'custom back icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'antd',
              component: 'AIcon',
              nameProp: 'type',
            },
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
            'en-US': 'Result status',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '结果的状态,决定图标和颜色',
            'en-US': 'result status,decide icons and colors',
          },
        },
        setter: [
          {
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
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: 'info',
      },
      {
        name: 'subTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'subTitle 文字',
            'en-US': 'SubTitle string',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'subTitle 文字',
            'en-US': 'subTitle string',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'title 文字',
            'en-US': 'Title string',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'title 文字',
            'en-US': 'title string',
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
    component: {
      isContainer: true,
    },
  },
  snippets: [
    {
      title: {
        type: 'i18n',
        'zh-CN': '结果',
        'en-US': 'Result',
      },
      screenshot: './screenshots/result.webp',
      schema: {
        componentName: 'AResult',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
