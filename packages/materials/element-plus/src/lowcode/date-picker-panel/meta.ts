import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (date-picker-panel); see https://element-plus.org/zh-CN/component/date-picker-panel.html
const meta = {
  componentName: 'ElDatePickerPanel',
  title: {
    type: 'i18n',
    'zh-CN': '日期选择器面板 beta',
    'en-US': 'DatePickerPanel',
  },
  description: {
    type: 'i18n',
    'zh-CN': 'DatePickerPanel是DatePicker的核心组件。',
    'en-US': 'DatePickerPanel is the core component of DatePicker.',
  },
  group: {
    type: 'i18n',
    'zh-CN': 'Element 组件',
    'en-US': 'Element Components',
  },
  category: {
    type: 'i18n',
    'zh-CN': '表单组件',
    'en-US': 'Form',
  },
  docUrl: 'https://element-plus.org/zh-CN/component/date-picker-panel.html',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'v-model',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'v-model',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'binding value, if it is an range picker, the length of the array should be 2',
            'en-US':
              'binding value, if it is an range picker, the length of the array should be 2',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'NumberSetter',
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'border',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'border',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the date picker is bordered',
            'en-US': 'whether the date picker is bordered',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabled',
            'en-US': 'Whether DatePicker is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether DatePicker is disabled',
            'en-US': 'whether DatePicker is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'clearable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'clearable',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to show clear button',
            'en-US': 'whether to show clear button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'editable',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'editable',
            'en-US': 'editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether the input is editable',
            'en-US': 'whether the input is editable',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'type',
            'en-US': 'Type of the picker',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'type of the picker. quarter, quarters, and quarterrange are supported since ^(2.14.5)',
            'en-US':
              'type of the picker. quarter, quarters, and quarterrange are supported since ^(2.14.5)',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'year',
                value: 'year',
              },
              {
                title: 'years',
                value: 'years',
              },
              {
                title: 'month',
                value: 'month',
              },
              {
                title: 'months',
                value: 'months',
              },
              {
                title: 'date',
                value: 'date',
              },
              {
                title: 'dates',
                value: 'dates',
              },
              {
                title: 'datetime',
                value: 'datetime',
              },
              {
                title: 'week',
                value: 'week',
              },
              {
                title: 'quarter',
                value: 'quarter',
              },
              {
                title: 'quarters',
                value: 'quarters',
              },
              {
                title: 'datetimerange',
                value: 'datetimerange',
              },
              {
                title: 'daterange',
                value: 'daterange',
              },
              {
                title: 'monthrange',
                value: 'monthrange',
              },
              {
                title: 'yearrange',
                value: 'yearrange',
              },
              {
                title: 'quarterrange',
                value: 'quarterrange',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'date',
      },
      {
        name: 'defaultValue',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultValue',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'optional, default date of the calendar',
            'en-US': 'optional, default date of the calendar',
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
        name: 'defaultTime',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'defaultTime',
            'en-US': 'defaultTime',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'optional, the time value to use when selecting date range',
            'en-US':
              'optional, the time value to use when selecting date range',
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
            'zh-CN': 'valueFormat',
            'en-US': 'Format of binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
            'en-US':
              'optional, format of binding value. If not specified, the binding value will be a Date object',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'dateFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'dateFormat',
            'en-US': 'dateFormat',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "optional, format of the date displayed in input's inner panel",
            'en-US':
              "optional, format of the date displayed in input's inner panel",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'YYYY-MM-DD',
      },
      {
        name: 'timeFormat',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'timeFormat',
            'en-US': 'timeFormat',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "optional, format of the time displayed in input's inner panel",
            'en-US':
              "optional, format of the time displayed in input's inner panel",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'unlinkPanels',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'unlinkPanels',
            'en-US': 'unlinkPanels',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'unlink two date-panels in range-picker',
            'en-US': 'unlink two date-panels in range-picker',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabledDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'disabledDate',
            'en-US': 'disabledDate',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'a function determining if a date is disabled with that date as its parameter. Should return a Boolean',
            'en-US':
              'a function determining if a date is disabled with that date as its parameter. Should return a Boolean',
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
        name: 'shortcuts',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'shortcuts',
            'en-US': 'shortcuts',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'an object array to set shortcut options',
            'en-US': 'an object array to set shortcut options',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'cellClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'cellClassName',
            'en-US': 'Custom className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'set custom className',
            'en-US': 'set custom className',
          },
        },
        setter: [
          {
            componentName: 'StringSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'showFooter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showFooter',
            'en-US': 'showFooter',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              "whether to show footer where the date picker is one enum 'dates' | 'months' | 'years' | 'quarters' | 'datetime' | 'datetimerange'",
            'en-US':
              "whether to show footer where the date picker is one enum 'dates' | 'months' | 'years' | 'quarters' | 'datetime' | 'datetimerange'",
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showConfirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showConfirm',
            'en-US': 'showConfirm',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'whether to show the confirm button',
            'en-US': 'whether to show the confirm button',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'showWeekNumber',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'showWeekNumber',
            'en-US': 'showWeekNumber',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'show the week number besides the week',
            'en-US': 'show the week number besides the week',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'prev-month',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'prev-month',
            'en-US': 'Prev month icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'prev month icon',
            'en-US': 'prev month icon',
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
        name: 'next-month',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'next-month',
            'en-US': 'Next month icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'next month icon',
            'en-US': 'next month icon',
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
        name: 'prev-year',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'prev-year',
            'en-US': 'Prev year icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'prev year icon',
            'en-US': 'prev year icon',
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
        name: 'next-year',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'next-year',
            'en-US': 'Next year icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'next year icon',
            'en-US': 'next year icon',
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
      events: [
        {
          name: 'onCalendarChange',
          description: {
            type: 'i18n',
            'zh-CN': '在日历所选日期更改时触发仅限“range”类型。',
            'en-US':
              'triggers when the calendar selected date is changed. Only for range',
          },
          template:
            "onCalendarChange(...args, extParams) {\n  // triggers when the calendar selected date is changed. Only for range\n  console.log('onCalendarChange', ...args)\n}",
        },
        {
          name: 'onPanelChange',
          description: {
            type: 'i18n',
            'zh-CN': '当日期面板改变时触发。',
            'en-US': 'triggers when the navigation button click.',
          },
          template:
            "onPanelChange(...args, extParams) {\n  // triggers when the navigation button click.\n  console.log('onPanelChange', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when a clear button is clicked',
            'en-US': 'triggers when a clear button is clicked',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when a clear button is clicked\n  console.log('onClear', ...args)\n}",
        },
      ],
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
        'zh-CN': '日期选择器面板 beta',
        'en-US': 'DatePickerPanel',
      },
      screenshot: './screenshots/date-picker-panel.webp',
      schema: {
        componentName: 'ElDatePickerPanel',
        props: {},
        children: '日期选择器面板',
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
