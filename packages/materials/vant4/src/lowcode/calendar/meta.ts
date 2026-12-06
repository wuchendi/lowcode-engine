import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (calendar); see https://vant-ui.github.io/vant/#/zh-CN/calendar
const meta = {
  componentName: 'VanCalendar',
  title: {
    type: 'i18n',
    'zh-CN': '日历',
    'en-US': 'Calendar',
  },
  description: {
    type: 'i18n',
    'zh-CN': '日历组件用于选择日期或日期区间。',
    'en-US': 'Calendar component for selecting dates or date ranges.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Vant 组件',
    'en-US': 'Vant Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form Components',
  },
  docUrl: 'https://vant-ui.github.io/vant/#/zh-CN/calendar',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择类型',
            'en-US': 'Type',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '选择类型：single 表示选择单个日期，multiple 表示选择多个日期，range 表示选择日期区间',
            'en-US': 'Type, can be set to range multiple',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'single',
      },
      {
        name: 'switchMode',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '切换模式',
            'en-US': 'Switch mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '切换模式：none 平铺展示所有月份，不展示切换按钮，month 支持按月切换，展示上个月/下个月按钮，year-month 支持按年切换，也支持按月切换，展示上一年/下一年，上个月/下个月按钮',
            'en-US':
              'Switch mode:none Display all months in a tiled format without switch buttons month Support switching by month, displaying buttons for previous month/next month year-month Support switching by year, as well as by month, displaying buttons for previous year/next year and previous month/next month',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'none',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日历标题',
            'en-US': 'Title of calendar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日历标题',
            'en-US': 'Title of calendar',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'color',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '主题色',
            'en-US': 'color',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '主题色，对底部按钮和选中日期生效',
            'en-US': 'Color for the bottom button and selected date',
          },
        },
        setter: 'ColorSetter',
        supportVariable: true,
        defaultValue: '#1989fa',
      },
      {
        name: 'minDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选择的最小日期',
            'en-US': 'Min date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选择的最小日期',
            'en-US': 'Min date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'maxDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选择的最大日期',
            'en-US': 'Max date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选择的最大日期',
            'en-US': 'Max date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'defaultDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '默认选中的日期',
            'en-US': 'Default selected date',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '默认选中的日期，type 为 multiple 或 range 时为数组，传入 null 表示默认不选择',
            'en-US': 'Default selected date',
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
        name: 'rowHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期行高',
            'en-US': 'Row height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期行高',
            'en-US': 'Row height',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '64',
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期格式化函数',
            'en-US': 'Day formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期格式化函数',
            'en-US': 'Day formatter',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'poppable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否以弹层的形式展示日历',
            'en-US': 'poppable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否以弹层的形式展示日历',
            'en-US': 'Whether to show the calendar inside a popup',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'lazyRender',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否只渲染可视区域的内容',
            'en-US': 'lazyRender',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否只渲染可视区域的内容',
            'en-US': 'Whether to enable lazy render',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showMark',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示月份背景水印',
            'en-US': 'showMark',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示月份背景水印',
            'en-US': 'Whether to show background month mark',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showTitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示日历标题',
            'en-US': 'Whether to show title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示日历标题',
            'en-US': 'Whether to show title',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showSubtitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示日历副标题',
            'en-US': 'Whether to show subtitle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示日历副标题（年月）',
            'en-US': 'Whether to show subtitle',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'showConfirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否展示确认按钮',
            'en-US': 'showConfirm',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否展示确认按钮',
            'en-US': 'Whether to show confirm button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为只读状态',
            'en-US': 'Whether to be readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为只读状态，只读状态下不能选择日期',
            'en-US': 'Whether to be readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'confirmText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮的文字',
            'en-US': 'Confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮的文字',
            'en-US': 'Confirm button text',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'confirmDisabledText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮处于禁用状态时的文字',
            'en-US': 'confirmDisabledText',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮处于禁用状态时的文字',
            'en-US': 'Confirm button text when disabled',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'firstDayOfWeek',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '周起始日',
            'en-US': 'firstDayOfWeek',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置周起始日',
            'en-US': 'Set the start day of week',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
        ],
        supportVariable: true,
        defaultValue: '0',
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
        'zh-CN': '日历',
        'en-US': 'Calendar',
      },
      screenshot: './screenshots/calendar.webp',
      schema: {
        componentName: 'VanCalendar',
        props: {
          poppable: false,
          showConfirm: false,
          style: {
            height: '400px',
          },
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
