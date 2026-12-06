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
      {
        name: 'v-model:show',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示日历弹窗',
            'en-US': 'Whether to show calendar',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示日历弹窗',
            'en-US': 'Whether to show calendar',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
      },
      {
        name: 'position',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '弹出位置',
            'en-US': 'Popup position',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '弹出位置，可选值为 top right left',
            'en-US': 'Popup position, can be set to top right left',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'top',
                value: 'top',
              },
              {
                title: 'right',
                value: 'right',
              },
              {
                title: 'left',
                value: 'left',
              },
            ],
          },
        },
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'round',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否显示圆角弹窗',
            'en-US': 'round',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否显示圆角弹窗',
            'en-US': 'Whether to show round corner',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnPopstate',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在页面回退时自动关闭',
            'en-US': 'closeOnPopstate',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在页面回退时自动关闭',
            'en-US': 'Whether to close when popstate',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'closeOnClickOverlay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'closeOnClickOverlay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否在点击遮罩层后关闭',
            'en-US': 'Whether to close when overlay is clicked',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'safeAreaInsetTop',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启顶部安全区适配',
            'en-US': 'safeAreaInsetTop',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启顶部安全区适配',
            'en-US': 'Whether to enable top safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'safeAreaInsetBottom',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'safeAreaInsetBottom',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否开启底部安全区适配',
            'en-US': 'Whether to enable bottom safe area adaptation',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'teleport',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点',
            'en-US': 'teleport',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '指定挂载的节点，等同于 Teleport 组件的 to 属性',
            'en-US':
              'Specifies a target element where Calendar will be mounted',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'maxRange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '日期区间最多可选天数',
            'en-US': 'Number of selectable days',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '日期区间最多可选天数',
            'en-US': 'Number of selectable days',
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
      },
      {
        name: 'rangePrompt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'rangePrompt',
            'en-US': 'rangePrompt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择超过最多可选天数时的提示文案',
            'en-US': 'Error message when exceeded max range',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'showRangePrompt',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '范围选择超过最多可选天数时',
            'en-US': 'showRangePrompt',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择超过最多可选天数时，是否展示提示文案',
            'en-US': 'Whether prompt error message when exceeded max range',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
      },
      {
        name: 'allowSameDay',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'allowSameDay',
            'en-US': 'allowSameDay',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否允许日期范围的起止时间为同一天',
            'en-US':
              'Whether the start and end time of the range is allowed on the same day',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'subtitle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义日历副标题',
            'en-US': 'Custom subtitle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义日历副标题',
            'en-US': 'Custom subtitle',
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
        name: 'month-title',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义每个月份的小标题',
            'en-US': 'month-title',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义每个月份的小标题',
            'en-US': 'Custom title of every month',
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
        name: 'footer',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义底部区域内容',
            'en-US': 'Custom footer',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义底部区域内容',
            'en-US': 'Custom footer',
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
        name: 'confirm-text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮的内容',
            'en-US': 'Custom confirm text',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义确认按钮的内容',
            'en-US': 'Custom confirm text',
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
        name: 'top-info',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义日期上方的提示信息',
            'en-US': 'top-info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义日期上方的提示信息',
            'en-US': 'Custom top info of day',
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
        name: 'bottom-info',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义日期下方的提示信息',
            'en-US': 'bottom-info',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义日期下方的提示信息',
            'en-US': 'Custom bottom info of day',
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
        name: 'text',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义日期内容',
            'en-US': 'Custom text of day',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义日期内容',
            'en-US': 'Custom text of day',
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
        name: 'prev-month',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义上个月按钮',
            'en-US': 'Custom previous month button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义上个月按钮',
            'en-US': 'Custom previous month button',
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
            'zh-CN': '自定义上一年按钮',
            'en-US': 'Custom previous year button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义上一年按钮',
            'en-US': 'Custom previous year button',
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
            'zh-CN': '自定义下个月按钮',
            'en-US': 'Custom next month button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下个月按钮',
            'en-US': 'Custom next month button',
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
            'zh-CN': '自定义下一年按钮',
            'en-US': 'Custom next year button',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义下一年按钮',
            'en-US': 'Custom next year button',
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
          name: 'onSelect',
          description: {
            type: 'i18n',
            'zh-CN': '点击并选中任意日期时触发',
            'en-US': 'Emitted when date is selected',
          },
          template:
            "onSelect(extParams) {\n  // Emitted when date is selected\n  console.log('onSelect', extParams)\n}",
        },
        {
          name: 'onConfirm',
          description: {
            type: 'i18n',
            'zh-CN':
              '日期选择完成后触发，若 show-confirm 为 true，则点击确认按钮后触发',
            'en-US':
              'Emitted after date selection is complete, if show-confirm is true, it is Emitted after clicking the confirm button',
          },
          template:
            "onConfirm(extParams) {\n  // Emitted after date selection is complete, if show-confirm is true, it is Emitted after clicking the confirm button\n  console.log('onConfirm', extParams)\n}",
        },
        {
          name: 'onOpen',
          description: {
            type: 'i18n',
            'zh-CN': '打开弹出层时触发',
            'en-US': 'Emitted when opening Popup',
          },
          template:
            "onOpen(extParams) {\n  // Emitted when opening Popup\n  console.log('onOpen', extParams)\n}",
        },
        {
          name: 'onClose',
          description: {
            type: 'i18n',
            'zh-CN': '关闭弹出层时触发',
            'en-US': 'Emitted when closing Popup',
          },
          template:
            "onClose(extParams) {\n  // Emitted when closing Popup\n  console.log('onClose', extParams)\n}",
        },
        {
          name: 'onOpened',
          description: {
            type: 'i18n',
            'zh-CN': '打开弹出层且动画结束后触发',
            'en-US': 'Emitted when Popup is opened',
          },
          template:
            "onOpened(extParams) {\n  // Emitted when Popup is opened\n  console.log('onOpened', extParams)\n}",
        },
        {
          name: 'onClosed',
          description: {
            type: 'i18n',
            'zh-CN': '关闭弹出层且动画结束后触发',
            'en-US': 'Emitted when Popup is closed',
          },
          template:
            "onClosed(extParams) {\n  // Emitted when Popup is closed\n  console.log('onClosed', extParams)\n}",
        },
        {
          name: 'onUnselect',
          description: {
            type: 'i18n',
            'zh-CN': '当日历组件的 type 为 multiple 时，取消选中日期时触发',
            'en-US': 'Emitted when unselect date when type is multiple',
          },
          template:
            "onUnselect(extParams) {\n  // Emitted when unselect date when type is multiple\n  console.log('onUnselect', extParams)\n}",
        },
        {
          name: 'onMonthShow',
          description: {
            type: 'i18n',
            'zh-CN':
              '当某个月份进入可视区域时触发（switch-mode 为 none 时生效）',
            'en-US':
              'Emitted when a month enters the visible area (effective when switch mode is none)',
          },
          template:
            "onMonthShow(extParams) {\n  // Emitted when a month enters the visible area (effective when switch mode is none)\n  console.log('onMonthShow', extParams)\n}",
        },
        {
          name: 'onOverRange',
          description: {
            type: 'i18n',
            'zh-CN': '范围选择超过最多可选天数时触发',
            'en-US': 'Emitted when exceeded max range',
          },
          template:
            "onOverRange(extParams) {\n  // Emitted when exceeded max range\n  console.log('onOverRange', extParams)\n}",
        },
        {
          name: 'onClickSubtitle',
          description: {
            type: 'i18n',
            'zh-CN': '点击日历副标题时触发',
            'en-US': 'Emitted when clicking the subtitle',
          },
          template:
            "onClickSubtitle(extParams) {\n  // Emitted when clicking the subtitle\n  console.log('onClickSubtitle', extParams)\n}",
        },
        {
          name: 'onClickDisabledDate',
          description: {
            type: 'i18n',
            'zh-CN': '点击禁用日期时触发',
            'en-US': 'Emitted when clicking disabled date',
          },
          template:
            "onClickDisabledDate(extParams) {\n  // Emitted when clicking disabled date\n  console.log('onClickDisabledDate', extParams)\n}",
        },
        {
          name: 'onClickOverlay',
          description: {
            type: 'i18n',
            'zh-CN': '点击遮罩层时触发',
            'en-US': 'Emitted when overlay is clicked',
          },
          template:
            "onClickOverlay(extParams) {\n  // Emitted when overlay is clicked\n  console.log('onClickOverlay', extParams)\n}",
        },
        {
          name: 'onPanelChange',
          description: {
            type: 'i18n',
            'zh-CN': '日历面板切换时触发（switch-mode 不为 none 时生效）',
            'en-US':
              'Emitted when switching calendar panel (effective when switch mode is not none)',
          },
          template:
            "onPanelChange(extParams) {\n  // Emitted when switching calendar panel (effective when switch mode is not none)\n  console.log('onPanelChange', extParams)\n}",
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
