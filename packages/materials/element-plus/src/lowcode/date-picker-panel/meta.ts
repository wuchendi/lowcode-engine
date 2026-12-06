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
            'zh-CN': '绑定值',
            'en-US': 'Binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '绑定值，如果是 range 选择器，数组长度应为 2',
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
            'zh-CN': '日期选择器是否有边框',
            'en-US': 'border',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期选择器是否有边框',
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
            'zh-CN': '禁用',
            'en-US': 'Whether DatePicker is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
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
            'zh-CN': '是否显示清除按钮',
            'en-US': 'clearable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示清除按钮',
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
            'zh-CN': '文本框可输入',
            'en-US': 'editable',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '文本框可输入',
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
              'type of the picker. quarter, quarters, and quarterrange are supported since 2.14.5',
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
            'zh-CN': '选择器打开时默认显示的时间',
            'en-US': 'defaultValue',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选，选择器打开时默认显示的时间',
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
            'zh-CN': '范围选择时选中日期所使用的当日内具体时刻',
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
            'zh-CN': '绑定值的格式',
            'en-US': 'Format of binding value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选，绑定值的格式。不指定则绑定值为 Date 对象',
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
            'zh-CN': '可选，输入框内部面板中显示的日期格式',
            'en-US':
              "optional, format of the date displayed in input's inner panel",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
            'zh-CN': '可选，输入框内部面板中显示的时间格式',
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
            'zh-CN': '在范围选择器里取消两个日期面板之间的联动',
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
              '一个用来判断该日期是否被禁用的函数，接受一个 Date 对象作为参数。应该返回一个 Boolean 值。',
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
            'zh-CN': '快捷选项',
            'en-US': 'shortcuts',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置快捷选项，需要传入数组对象',
            'en-US': 'an object array to set shortcut options',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'ObjectSetter',
                initialValue: {
                  text: '今天',
                },
                props: {
                  config: {
                    items: [
                      {
                        name: 'text',
                        title: {
                          type: 'i18n',
                          'zh-CN': '文本',
                          'en-US': 'Text',
                        },
                        setter: 'StringSetter',
                        isRequired: true,
                      },
                      {
                        name: 'value',
                        title: {
                          type: 'i18n',
                          'zh-CN': '日期',
                          'en-US': 'Value',
                        },
                        setter: 'FunctionSetter',
                      },
                    ],
                  },
                },
              },
            },
          },
          {
            componentName: 'JsonSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'cellClassName',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义类名',
            'en-US': 'Custom className',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '设置自定义类名',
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
            'zh-CN': 'whether to show footer where the date picker is one enum',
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
            'zh-CN': '是否显示确定按钮',
            'en-US': 'showConfirm',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示确定按钮',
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
            'zh-CN': '显示周数',
            'en-US': 'showWeekNumber',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示周数(除周外)',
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
            'zh-CN': '上个月的图标',
            'en-US': 'Prev month icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上个月的图标',
            'en-US': 'prev month icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      },
      {
        name: 'next-month',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下个月的图标',
            'en-US': 'Next month icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下个月的图标',
            'en-US': 'next month icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      },
      {
        name: 'prev-year',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '上一年图标',
            'en-US': 'Prev year icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '上一年图标',
            'en-US': 'prev year icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
      },
      {
        name: 'next-year',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '下一年图标',
            'en-US': 'Next year icon',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '下一年图标',
            'en-US': 'next year icon',
          },
        },
        setter: [
          {
            componentName: 'CIconSetter',
            props: {
              library: 'element-plus',
              component: 'ElSvgIcon',
              nameProp: 'name',
              wrapper: 'ElIcon',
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
            'zh-CN': '当点击清除按钮时触发',
            'en-US': 'triggers when a clear button is clicked',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when a clear button is clicked\n  console.log('onClear', ...args)\n}",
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
