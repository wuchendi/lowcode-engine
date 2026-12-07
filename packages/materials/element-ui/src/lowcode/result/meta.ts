import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-ui docs (result); see https://element.eleme.cn/#/zh-CN/component/result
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
  docUrl: 'https://element.eleme.cn/#/zh-CN/component/result',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'Title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '标题',
            'en-US': 'title',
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
            'zh-CN': '二级标题',
            'en-US': 'Sub title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '二级标题',
            'en-US': 'sub title',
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
            'zh-CN': '图标类型',
            'en-US': 'Icon type',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '图标类型',
            'en-US': 'icon type',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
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
        name: 'extra',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义底部额外区域',
            'en-US': 'Custom  extra area',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义底部额外区域',
            'en-US': 'custom  extra area',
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
