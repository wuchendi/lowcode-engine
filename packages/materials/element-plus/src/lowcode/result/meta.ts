import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (result); see https://element-plus.org/zh-CN/component/result.html
const meta = {
  componentName: 'ElResult',
  title: {
    type: 'i18n',
    'zh-CN': '结果',
    'en-US': 'Result',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于对用户的操作结果或者异常状态做反馈。',
    'en-US':
      "Used to give feedback on the result of user's operation or access exception.",
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/result.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'result 组件的标题',
            'en-US': 'Title of result',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'result 组件的标题',
            'en-US': 'title of result',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'subTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'result 组件的副标题',
            'en-US': 'Sub title of result',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'result 组件的副标题',
            'en-US': 'sub title of result',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'icon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'result 组件的图标类型',
            'en-US': 'Icon type of result',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'result 组件的图标类型',
            'en-US': 'icon type of result',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'primary',
                value: 'primary',
              },
              {
                title: 'success',
                value: 'success',
              },
              {
                title: 'warning',
                value: 'warning',
              },
              {
                title: 'info',
                value: 'info',
              },
              {
                title: 'error',
                value: 'error',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'info',
      },
      {
        name: 'sub-title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'sub-title',
            'en-US': 'sub-title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content as result sub title',
            'en-US': 'content as result sub title',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
      },
      {
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'extra',
            'en-US': 'extra',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'content as result extra area',
            'en-US': 'content as result extra area',
          },
        },
        setter: {
          componentName: 'SlotSetter',
          initialValue: {
            type: 'JSSlot',
            value: [],
          },
        },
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
        'zh-CN': '结果',
        'en-US': 'Result',
      },
      screenshot: './screenshots/result.webp',
      schema: {
        componentName: 'ElResult',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
