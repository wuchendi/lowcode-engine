import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (date-picker); see https://1x.antdv.com/components/date-picker-cn/
const meta = {
  componentName: 'ADatePickerMonthPicker',
  title: {
    type: 'i18n',
    'zh-CN': '日期选择框 MonthPicker',
    'en-US': 'DatePicker MonthPicker',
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
  docUrl: 'https://1x.antdv.com/components/date-picker-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认日期',
            'en-US': 'To set default date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认日期',
            'en-US': 'to set default date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultPickerValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认面板日期',
            'en-US': 'defaultPickerValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认面板日期',
            'en-US': 'to set default picker date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'format',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '展示的日期格式',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示的日期格式，配置参考 moment.js',
            'en-US':
              'to set the date format. When an array is provided, all values are used for parsing and first value for display. refer to moment.js',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'YYYY-MM',
      },
      {
        name: 'monthCellContentRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义的月份内容渲染方法',
            'en-US': 'monthCellContentRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义的月份内容渲染方法',
            'en-US':
              'Custom month cell content render method by setting a scoped slot',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'renderExtraFooter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '在面板中添加额外的页脚',
            'en-US': 'renderExtraFooter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '在面板中添加额外的页脚',
            'en-US': 'render extra footer in panel by setting a scoped slot',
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
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期',
            'en-US': 'To set date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期',
            'en-US': 'to set date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
    ],
    supports: {
      style: true,
      className: true,
      events: [
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '时间发生变化的回调，发生在用户选择时间时',
            'en-US':
              'a callback function, can be executed when the selected time is changing',
          },
          template:
            "onChange(extParams) {\n  // a callback function, can be executed when the selected time is changing\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '日期选择框 MonthPicker',
        'en-US': 'DatePicker MonthPicker',
      },
      screenshot: './screenshots/date-picker-month-picker.webp',
      schema: {
        componentName: 'ADatePickerMonthPicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
