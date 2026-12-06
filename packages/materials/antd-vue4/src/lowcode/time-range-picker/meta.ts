import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (time-picker); see https://antdv.com/components/time-picker-cn
const meta = {
  componentName: 'ATimeRangePicker',
  title: {
    type: 'i18n',
    'zh-CN': '时间选择框 TimeRangePicker',
    'en-US': 'TimePicker TimeRangePicker',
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
  docUrl: 'https://antdv.com/components/time-picker-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'order',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '始末时间是否自动排序',
            'en-US': 'order',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '始末时间是否自动排序',
            'en-US': 'Order start and end time',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabledTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可选择的时间',
            'en-US': 'disabledTime',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可选择的时间',
            'en-US': 'To specify the time that cannot be selected',
          },
        },
        setter: 'FunctionSetter',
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
        'zh-CN': '时间选择框 TimeRangePicker',
        'en-US': 'TimePicker TimeRangePicker',
      },
      screenshot: './screenshots/time-range-picker.webp',
      schema: {
        componentName: 'ATimeRangePicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
