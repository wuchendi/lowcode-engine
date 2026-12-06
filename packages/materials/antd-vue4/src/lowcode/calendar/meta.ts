import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the ant-design-vue docs (calendar); see https://antdv.com/components/calendar-cn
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
  docUrl: 'https://antdv.com/components/calendar-cn',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'dateCellRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作用域插槽',
            'en-US': 'dateCellRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '作用域插槽，用来自定义渲染日期单元格，返回内容会被追加到单元格,',
            'en-US':
              'Customize the display of the date cell by setting a scoped slot, the returned content will be appended to the cell',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'dateFullCellRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作用域插槽',
            'en-US': 'dateFullCellRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作用域插槽，自定义渲染日期单元格，返回内容覆盖单元格',
            'en-US':
              'Customize the display of the date cell by setting a scoped slot, the returned content will override the cell',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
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
        setter: 'JsonSetter',
        supportVariable: true,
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
        name: 'monthCellRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作用域插槽',
            'en-US': 'monthCellRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作用域插槽，自定义渲染月单元格，返回内容会被追加到单元格',
            'en-US':
              'Customize the display of the month cell by setting a scoped slot, the returned content will be appended to the cell',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'monthFullCellRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '作用域插槽',
            'en-US': 'monthFullCellRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '作用域插槽，自定义渲染月单元格，返回内容覆盖单元格',
            'en-US':
              'Customize the display of the month cell by setting a scoped slot, the returned content will override the cell',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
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
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'v-model:value',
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
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'JsonSetter',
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
              '可选，绑定值的格式，对 value、defaultValue 起作用。不指定则绑定值为 dayjs 对象',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '日期变化时的回调, 面板变化有可能导致日期变化',
            'en-US': 'Callback for when value change',
          },
          template:
            "onChange(extParams) {\n  // Callback for when value change\n  console.log('onChange', extParams)\n}",
        },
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
            'zh-CN': '选择日期回调，包含来源信息',
            'en-US':
              'Callback for when a date is selected, include source info',
          },
          template:
            "onSelect(extParams) {\n  // Callback for when a date is selected, include source info\n  console.log('onSelect', extParams)\n}",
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
