import type { IPublicTypeComponentMetadata } from '@cdlab996/lowcode-types'

// Generated from the element-plus docs (time-picker); see https://element-plus.org/zh-CN/component/time-picker.html
const meta = {
  componentName: 'ElTimePicker',
  title: {
    type: 'i18n',
    'zh-CN': '时间选择器',
    'en-US': 'TimePicker',
  },
  description: {
    type: 'i18n',
    'zh-CN': '用于选择或输入日期',
    'en-US': 'Use Time Picker for time input.',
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
  docUrl: 'https://element-plus.org/zh-CN/component/time-picker.html',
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
            'zh-CN': '绑定值，如果它是数组，长度应该是 2',
            'en-US': 'binding value, if it is an array, the length should be 2',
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
        name: 'readonly',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '完全只读',
            'en-US': 'readonly',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '完全只读',
            'en-US': 'whether TimePicker is read only',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'disabled',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'Whether TimePicker is disabled',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁用',
            'en-US': 'whether TimePicker is disabled',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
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
        name: 'size',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'Size of Input',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框尺寸',
            'en-US': 'size of Input',
          },
        },
        setter: {
          componentName: 'RadioGroupSetter',
          props: {
            options: [
              {
                title: 'large',
                value: 'large',
              },
              {
                title: 'default',
                value: 'default',
              },
              {
                title: 'small',
                value: 'small',
              },
            ],
          },
        },
        supportVariable: true,
      },
      {
        name: 'placeholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '非范围选择时的占位内容',
            'en-US': 'Placeholder in non-range mode',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '非范围选择时的占位内容',
            'en-US': 'placeholder in non-range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'startPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '范围选择时开始日期的占位内容',
            'en-US': 'startPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择时开始日期的占位内容',
            'en-US': 'placeholder for the start time in range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'endPlaceholder',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '范围选择时结束日期的占位内容',
            'en-US': 'endPlaceholder',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '范围选择时结束日期的占位内容',
            'en-US': 'placeholder for the end time in range mode',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'isRange',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否为时间范围选择',
            'en-US': 'isRange',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否为时间范围选择',
            'en-US': 'whether to pick a time range',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'arrowControl',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '是否使用箭头进行时间选择',
            'en-US': 'arrowControl',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '是否使用箭头进行时间选择',
            'en-US': 'whether to pick time using arrow buttons',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: false,
      },
      {
        name: 'popperClass',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperClass',
            'en-US': 'popperClass',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'TimePicker 下拉框的类名',
            'en-US': "custom class name for TimePicker's dropdown",
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'popperStyle',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'popperStyle',
            'en-US': 'popperStyle',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '为 TimePicke 的下拉菜单自定义样式',
            'en-US': "custom style for TimePicker's dropdown",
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
        name: 'popperOptions',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义 popper 选项',
            'en-US': 'popperOptions',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义 popper 选项，更多请参考 popper.js',
            'en-US': 'Customized popper option see more at popper.js',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'fallbackPlacements',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'fallbackPlacements',
            'en-US': 'fallbackPlacements',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'list of possible positions for Tooltip popper.js',
            'en-US': 'list of possible positions for Tooltip popper.js',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'placement',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'placement',
            'en-US': 'Position of dropdown',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'position of dropdown',
            'en-US': 'position of dropdown',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'bottom',
      },
      {
        name: 'rangeSeparator',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '选择范围时的分隔符',
            'en-US': 'Range separator',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '选择范围时的分隔符',
            'en-US': 'range separator',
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
            'zh-CN': '显示在输入框中的格式',
            'en-US': 'format',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '显示在输入框中的格式',
            'en-US': 'format of the displayed value in the input box',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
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
        name: 'id',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'id',
            'en-US': 'id',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input id 属性',
            'en-US': 'same as id in native input',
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
        name: 'name',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'name',
            'en-US': 'name',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '等价于原生 input name 属性',
            'en-US': 'same as name in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'ariaLabel',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'ariaLabel',
            'en-US': 'ariaLabel',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'same as aria-label in native input',
            'en-US': 'same as aria-label in native input',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
      },
      {
        name: 'prefixIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义前缀图标',
            'en-US': 'Custom prefix icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义前缀图标',
            'en-US': 'Custom prefix icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'Clock',
      },
      {
        name: 'clearIcon',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'Custom clear icon component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '自定义清除图标',
            'en-US': 'Custom clear icon component',
          },
        },
        setter: 'StringSetter',
        supportVariable: true,
        defaultValue: 'CircleClose',
      },
      {
        name: 'disabledHours',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁止选择部分小时选项',
            'en-US': 'disabledHours',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁止选择部分小时选项',
            'en-US': 'To specify the array of hours that cannot be selected',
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
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabledMinutes',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁止选择部分分钟选项',
            'en-US': 'disabledMinutes',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁止选择部分分钟选项',
            'en-US': 'To specify the array of minutes that cannot be selected',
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
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'disabledSeconds',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '禁止选择部分秒选项',
            'en-US': 'disabledSeconds',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '禁止选择部分秒选项',
            'en-US': 'To specify the array of seconds that cannot be selected',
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
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'tabindex',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'Input tabindex',
          },
          tip: {
            type: 'i18n',
            'zh-CN': '输入框的 tabindex',
            'en-US': 'input tabindex',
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
        name: 'emptyValues',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'emptyValues',
            'en-US': 'Empty values of component',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'empty values of component, see config-provider',
            'en-US': 'empty values of component, see config-provider',
          },
        },
        setter: 'JsonSetter',
        supportVariable: true,
      },
      {
        name: 'valueOnClear',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'valueOnClear',
            'en-US': 'Clear return value',
          },
          tip: {
            type: 'i18n',
            'zh-CN': 'clear return value, see config-provider',
            'en-US': 'clear return value, see config-provider',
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
            componentName: 'BoolSetter',
          },
          {
            componentName: 'FunctionSetter',
          },
        ],
        supportVariable: true,
      },
      {
        name: 'saveOnBlur',
        title: {
          label: {
            type: 'i18n',
            'zh-CN': 'saveOnBlur',
            'en-US': 'saveOnBlur',
          },
          tip: {
            type: 'i18n',
            'zh-CN':
              'Whether to auto-fill the input with the current time on focus when no value is selected',
            'en-US':
              'Whether to auto-fill the input with the current time on focus when no value is selected',
          },
        },
        setter: 'BoolSetter',
        supportVariable: true,
        defaultValue: true,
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
            'zh-CN': 'triggers when user confirms the value',
            'en-US': 'triggers when user confirms the value',
          },
          template:
            "onChange(...args, extParams) {\n  // triggers when user confirms the value\n  console.log('onChange', ...args)\n}",
        },
        {
          name: 'onBlur',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when Input blurs',
            'en-US': 'triggers when Input blurs',
          },
          template:
            "onBlur(...args, extParams) {\n  // triggers when Input blurs\n  console.log('onBlur', ...args)\n}",
        },
        {
          name: 'onFocus',
          description: {
            type: 'i18n',
            'zh-CN': 'triggers when Input focuses',
            'en-US': 'triggers when Input focuses',
          },
          template:
            "onFocus(...args, extParams) {\n  // triggers when Input focuses\n  console.log('onFocus', ...args)\n}",
        },
        {
          name: 'onClear',
          description: {
            type: 'i18n',
            'zh-CN':
              'triggers when the clear icon is clicked in a clearable TimePicker',
            'en-US':
              'triggers when the clear icon is clicked in a clearable TimePicker',
          },
          template:
            "onClear(...args, extParams) {\n  // triggers when the clear icon is clicked in a clearable TimePicker\n  console.log('onClear', ...args)\n}",
        },
        {
          name: 'onVisibleChange',
          description: {
            type: 'i18n',
            'zh-CN':
              "triggers when the TimePicker's dropdown appears/disappears",
            'en-US':
              "triggers when the TimePicker's dropdown appears/disappears",
          },
          template:
            "onVisibleChange(...args, extParams) {\n  // triggers when the TimePicker's dropdown appears/disappears\n  console.log('onVisibleChange', ...args)\n}",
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
        'zh-CN': '时间选择器',
        'en-US': 'TimePicker',
      },
      screenshot: './screenshots/time-picker.webp',
      schema: {
        componentName: 'ElTimePicker',
        props: {},
      },
    },
  ],
} as IPublicTypeComponentMetadata

export default meta
