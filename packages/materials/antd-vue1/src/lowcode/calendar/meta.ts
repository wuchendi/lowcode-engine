import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (calendar); see https://1x.antdv.com/components/calendar-cn/
const meta = {
  componentName: 'ACalendar',
  title: {
    type: 'i18n',
    'zh-CN': '日历',
    'en-US': 'Calendar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '按照日历形式展示数据的容器。',
    'en-US': 'Container for displaying data in calendar form.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Ant Design 组件',
    'en-US': 'Ant Design Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '数据展示',
    'en-US': 'Data Display',
  },
  docUrl: 'https://1x.antdv.com/components/calendar-cn/',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认展示的日期',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '默认展示的日期',
            'en-US': 'The date selected by default',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'disabledDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '不可选择的日期',
            'en-US': 'disabledDate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '不可选择的日期',
            'en-US':
              'Function that specifies the dates that cannot be selected',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'fullscreen',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否全屏显示',
            'en-US': 'fullscreen',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否全屏显示',
            'en-US': 'Whether to display in full-screen',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'locale',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '国际化配置',
            'en-US': "The calendar's locale",
          },
          tip: {
            type: 'i18n',
            'zh-CN': '国际化配置',
            'en-US': "The calendar's locale",
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'mode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '初始模式',
            'en-US': 'mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '初始模式，month/year',
            'en-US': 'The display mode of the calendar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'month',
      },
      {
        name: 'validRange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可以显示的日期',
            'en-US': 'To set valid range',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置可以显示的日期',
            'en-US': 'to set valid range',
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
            'zh-CN': '展示日期',
            'en-US': 'The current selected date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '展示日期',
            'en-US': 'The current selected date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'headerRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义头部内容',
            'en-US': 'headerRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义头部内容',
            'en-US': 'render custom header in panel',
          },
        },
        setter: [
          {
            componentName: 'JsonSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'valueFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '绑定值的格式',
            'en-US': 'Format of binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '可选，绑定值的格式，对 value、defaultValue 起作用。不指定则绑定值为 moment 对象',
            'en-US':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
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
          name: 'onPanelChange',
          description: {
            type: 'i18n',
            'zh-CN': '日期面板变化回调',
            'en-US': 'Callback for when panel changes',
          },
          template:
            "onPanelChange(extParams) {\n  // Callback for when panel changes\n  console.log('onPanelChange', extParams)\n}",
        },
        {
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击选择日期回调',
            'en-US': 'Callback for when a date is selected',
          },
          template:
            "onSelect(extParams) {\n  // Callback for when a date is selected\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '日期变化时的回调, 面板变化有可能导致日期变化',
            'en-US': 'Callback for when value change',
          },
          template:
            "onChange(extParams) {\n  // Callback for when value change\n  console.log('onChange', extParams)\n}",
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
        'zh-CN': '日历',
        'en-US': 'Calendar',
      },
      screenshot: './screenshots/calendar.webp',
      schema: {
        componentName: 'ACalendar',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
