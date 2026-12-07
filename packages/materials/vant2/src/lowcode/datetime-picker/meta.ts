import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the vant docs (datetime-picker); see https://vant-ui.github.io/vant/v2/#/zh-CN/datetime-picker
const meta = {
  componentName: 'VanDatetimePicker',
  title: {
    type: 'i18n',
    'zh-CN': '时间选择',
    'en-US': 'DatetimePicker',
  },
  description: {
    type: 'i18n',
    'zh-CN':
      '时间选择器，支持日期、年月、时分等维度，通常与弹出层组件配合使用。',
    'en-US':
      'Used to select time, support date and time dimensions, usually used with the Popup component.',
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
  docUrl: 'https://vant-ui.github.io/vant/v2/#/zh-CN/datetime-picker',
  devMode: 'proCode',
  configure: {
    props: [
      {
        name: 'type',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '时间类型',
            'en-US': 'type',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '时间类型，可选值为 date time  year-month month-day datehour',
            'en-US': 'Can be set to date time year-month month-day datehour',
          },
        },
        setter: {
          componentName: 'SelectSetter',
          props: {
            options: [
              {
                title: 'date',
                value: 'date',
              },
              {
                title: 'time',
                value: 'time',
              },
              {
                title: 'year-month',
                value: 'year-month',
              },
              {
                title: 'month-day',
                value: 'month-day',
              },
              {
                title: 'datehour',
                value: 'datehour',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'datetime',
      },
      {
        name: 'title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '顶部栏标题',
            'en-US': 'Toolbar title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '顶部栏标题',
            'en-US': 'Toolbar title',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'confirmButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'Text of confirm button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '确认按钮文字',
            'en-US': 'Text of confirm button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'cancelButtonText',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of cancel button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '取消按钮文字',
            'en-US': 'Text of cancel button',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showToolbar',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示顶部栏',
            'en-US': 'Whether to show toolbar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示顶部栏',
            'en-US': 'Whether to show toolbar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'loading',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示加载状态',
            'en-US': 'loading',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示加载状态',
            'en-US': 'Whether to show loading prompt',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
            'zh-CN': '是否为只读状态，只读状态下无法切换选项',
            'en-US': 'Whether to be readonly',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'filter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项过滤函数',
            'en-US': 'Option filter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项过滤函数',
            'en-US': 'Option filter',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'formatter',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项格式化函数',
            'en-US': 'Option text formatter',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项格式化函数',
            'en-US': 'Option text formatter',
          },
        },
        setter: 'FunctionSetter',
        supportVariable: true,
      },
      {
        name: 'columnsOrder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义列排序数组',
            'en-US': 'Array for ordering columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              '自定义列排序数组, 子项可选值为 year、month、day、hour、minute',
            'en-US':
              'Array for ordering columns, where item can be set to year, month, day, hour and minute',
          },
        },
        setter: [
          {
            componentName: 'ArraySetter',
            props: {
              itemSetter: {
                componentName: 'SelectSetter',
                props: {
                  options: [
                    {
                      title: 'year',
                      value: 'year',
                    },
                    {
                      title: 'month',
                      value: 'month',
                    },
                    {
                      title: 'day',
                      value: 'day',
                    },
                    {
                      title: 'hour',
                      value: 'hour',
                    },
                    {
                      title: 'minute',
                      value: 'minute',
                    },
                  ],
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
        name: 'itemHeight',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选项高度',
            'en-US': 'Option height',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选项高度，支持 px vw vh rem 单位，默认 px',
            'en-US': 'Option height, supports px vw vh rem unit, default px',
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
        defaultValue: '44',
      },
      {
        name: 'visibleItemCount',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可见的选项个数',
            'en-US': 'Count of visible columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可见的选项个数',
            'en-US': 'Count of visible columns',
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
        defaultValue: '6',
      },
      {
        name: 'swipeDuration',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '快速滑动时惯性滚动的时长',
            'en-US': 'swipeDuration',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '快速滑动时惯性滚动的时长，单位ms',
            'en-US': 'Duration of the momentum animation，unit ms',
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
        defaultValue: '1000',
      },
      {
        name: 'minDate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选的最小时间',
            'en-US': 'Min date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选的最小时间，精确到分钟',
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
            'zh-CN': '可选的最大时间',
            'en-US': 'Max date',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选的最大时间，精确到分钟',
            'en-US': 'Max date',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'minHour',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选的最小小时',
            'en-US': 'minHour',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选的最小小时',
            'en-US': 'Min hour for time type',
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
      {
        name: 'maxHour',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选的最大小时',
            'en-US': 'maxHour',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选的最大小时',
            'en-US': 'Max hour for time type',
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
        defaultValue: '23',
      },
      {
        name: 'minMinute',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选的最小分钟',
            'en-US': 'minMinute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选的最小分钟',
            'en-US': 'Max minute for time type',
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
      {
        name: 'maxMinute',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '可选的最大分钟',
            'en-US': 'maxMinute',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '可选的最大分钟',
            'en-US': 'Max minute for time type',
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
        defaultValue: '59',
      },
      {
        name: 'confirm',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮内容',
            'en-US': 'Custom confirm button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮内容',
            'en-US': 'Custom confirm button text',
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
        name: 'cancel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom cancel button text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义取消按钮内容',
            'en-US': 'Custom cancel button text',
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
        name: 'option',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'Custom option content',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项内容',
            'en-US': 'Custom option content',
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
        name: 'columns-top',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项上方内容',
            'en-US': 'Custom content above columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项上方内容',
            'en-US': 'Custom content above columns',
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
        name: 'columns-bottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义选项下方内容',
            'en-US': 'Custom content below columns',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义选项下方内容',
            'en-US': 'Custom content below columns',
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
          name: 'onChange',
          description: {
            type: 'i18n',
            'zh-CN': '当值变化时触发的事件',
            'en-US': 'Emitted when value changed',
          },
          template:
            "onChange(extParams) {\n  // Emitted when value changed\n  console.log('onChange', extParams)\n}",
        },
        {
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN': '点击完成按钮时触发的事件',
            'en-US': 'Emitted when the confirm button is clicked',
          },
          template:
            "onConfirm(extParams) {\n  // Emitted when the confirm button is clicked\n  console.log('onConfirm', extParams)\n}",
        },
        {
          name: 'onCancel',
          description: {
            type: 'i18n',
            'zh-CN': '点击取消按钮时触发的事件',
            'en-US': 'Emitted when the cancel button is clicked',
          },
          template:
            "onCancel(extParams) {\n  // Emitted when the cancel button is clicked\n  console.log('onCancel', extParams)\n}",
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
        'zh-CN': '时间选择',
        'en-US': 'DatetimePicker',
      },
      screenshot: './screenshots/datetime-picker.webp',
      schema: {
        componentName: 'VanDatetimePicker',
        props: {
          title: '时间选择',
        },
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
