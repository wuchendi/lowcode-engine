import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the antd docs (time-picker); see https://ant.design/components/time-picker-cn
const meta = {
  componentName: 'TimePicker.RangePicker',
  title: '时间选择框 RangePicker',
  group: 'Ant Design 组件',
  category: '数据录入',
  docUrl: 'https://ant.design/components/time-picker-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'disabledTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可选择的时间',
            'en-US': 'disabledTime',
          },
          tip: '不可选择的时间',
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'order',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '始末时间是否自动排序',
            'en-US': 'order',
          },
          tip: '始末时间是否自动排序',
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
      title: '时间选择框 RangePicker',
      screenshot: './screenshots/time-picker-range-picker.webp',
      schema: {
        componentName: 'TimePicker.RangePicker',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
